import assert from 'node:assert/strict';
import test from 'node:test';
import {
  cumulativeJourney,
  formatProgress,
  ledgerSummary,
  parseNprInput,
  progressPercent,
  remainingBalance,
  sumPayments,
} from '../public/js/money.js';
import { previewLedger } from '../public/js/preview-data.js';

test('preview totals are calculated from sample payments', () => {
  const paid = sumPayments(previewLedger.payments);
  assert.equal(paid, 14400);
  assert.equal(
    remainingBalance(previewLedger.totalPayable, previewLedger.payments),
    33600,
  );
  assert.equal(
    formatProgress(progressPercent(previewLedger.totalPayable, previewLedger.payments)),
    '30.00%',
  );
});

test('empty payments leave the full sample balance', () => {
  assert.equal(remainingBalance(48000, []), 48000);
  assert.equal(progressPercent(48000, []), 0);
});

test('one payment and partial repayment stay exact', () => {
  const one = ledgerSummary(48000, [
    { amount: 9600, date: '2025-11-03', remark: 'Sample installment' },
  ]);
  const partial = ledgerSummary(48000, [
    {
      amount: 9600,
      date: '2025-11-03',
      remark: 'Sample installment',
      status: 'accepted',
    },
    { amount: 4800, date: '2025-12-01', remark: 'Sample top-up', status: 'pending' },
  ]);

  assert.equal(one.recordedPaid, 9600);
  assert.equal(one.recordedRemaining, 38400);
  assert.equal(one.acceptedPaid, 0);
  assert.equal(one.pendingAmount, 9600);
  assert.equal(partial.recordedPaid, 14400);
  assert.equal(partial.acceptedPaid, 9600);
  assert.equal(partial.pendingAmount, 4800);
  assert.equal(partial.recordedRemaining, 33600);
  assert.equal(partial.confirmedRemaining, 38400);
});

test('cumulative journey uses running totals, not single payment amounts', () => {
  const journey = cumulativeJourney([
    { amount: 10000, date: '2025-01-03', remark: 'Sample A' },
    { amount: 15000, date: '2025-02-03', remark: 'Sample B' },
    { amount: 5000, date: '2025-03-03', remark: 'Sample C' },
  ]);

  assert.deepEqual(
    journey.map((point) => point.cumulative),
    [10000, 25000, 30000],
  );
});

test('same-day payments are grouped before the cumulative total', () => {
  const journey = cumulativeJourney([
    { amount: 4000, date: '2025-04-02', remark: 'Sample morning' },
    { amount: 2500, date: '2025-04-02', remark: 'Sample evening' },
    { amount: 1500, date: '2025-04-10', remark: 'Sample later' },
  ]);

  assert.equal(journey.length, 2);
  assert.equal(journey[0].amount, 6500);
  assert.equal(journey[0].cumulative, 6500);
  assert.equal(journey[1].cumulative, 8000);
});

test('out-of-order payments are sorted before cumulative totals', () => {
  const journey = cumulativeJourney([
    { amount: 5000, date: '2025-03-03', remark: 'Sample C' },
    { amount: 10000, date: '2025-01-03', remark: 'Sample A' },
    { amount: 15000, date: '2025-02-03', remark: 'Sample B' },
  ]);

  assert.deepEqual(
    journey.map((point) => point.date),
    ['2025-01-03', '2025-02-03', '2025-03-03'],
  );
  assert.deepEqual(
    journey.map((point) => point.cumulative),
    [10000, 25000, 30000],
  );
});

test('edited and deleted payments recalculate the journey', () => {
  const original = [
    { amount: 10000, date: '2025-01-03', remark: 'Sample A' },
    { amount: 15000, date: '2025-02-03', remark: 'Sample B' },
    { amount: 5000, date: '2025-03-03', remark: 'Sample C' },
  ];
  const edited = original.map((payment, index) =>
    index === 1 ? { ...payment, amount: 12000 } : payment,
  );
  const deleted = edited.filter((_, index) => index !== 2);

  assert.deepEqual(
    cumulativeJourney(edited).map((point) => point.cumulative),
    [10000, 22000, 27000],
  );
  assert.deepEqual(
    cumulativeJourney(deleted).map((point) => point.cumulative),
    [10000, 22000],
  );
});

test('paisa math avoids floating point drift', () => {
  assert.equal(
    sumPayments([
      { amount: 0.1, date: '2025-05-01', remark: 'Sample tenth' },
      { amount: 0.2, date: '2025-05-02', remark: 'Sample fifth' },
    ]),
    0.3,
  );
  assert.equal(parseNprInput('12.50'), 12.5);
  assert.equal(parseNprInput('12.555'), null);
  assert.equal(parseNprInput('-1'), null);
});

test('decimal and large sample amounts stay finite', () => {
  const summary = ledgerSummary(250000.5, [
    { amount: 100000.25, date: '2025-05-01', remark: 'Sample large' },
    { amount: 0.25, date: '2025-05-02', remark: 'Sample decimal' },
  ]);

  assert.equal(summary.paid, 100000.5);
  assert.equal(summary.remaining, 150000);
  assert.equal(Number.isFinite(summary.rawPercent), true);
});

test('full repayment and overpayment stay safe for charts', () => {
  const complete = ledgerSummary(20000, [
    { amount: 20000, date: '2025-06-01', remark: 'Sample close' },
  ]);
  const overpay = ledgerSummary(20000, [
    { amount: 23000, date: '2025-06-01', remark: 'Sample extra' },
  ]);

  assert.equal(complete.visualPercent, 100);
  assert.equal(complete.remaining, 0);
  assert.equal(overpay.rawPercent, 115);
  assert.equal(overpay.visualPercent, 100);
  assert.equal(overpay.overpay, 3000);
  assert.equal(overpay.visualPaid, 20000);
  assert.equal(overpay.visualRemaining, 0);
});

test('recorded accepted and pending amounts stay distinct', () => {
  const summary = ledgerSummary(48000, previewLedger.payments);
  assert.equal(summary.recordedPaid, 14400);
  assert.equal(summary.acceptedPaid, 9600);
  assert.equal(summary.pendingAmount, 4800);
  assert.equal(summary.recordedRemaining, 33600);
  assert.equal(summary.confirmedRemaining, 38400);
  assert.equal(
    summary.visualAccepted + summary.visualPending + summary.visualRemaining,
    48000,
  );
});

test('missing payable and invalid payments do not produce NaN chart values', () => {
  const missing = ledgerSummary(null, [
    { amount: 1200, date: '2025-07-01', remark: 'Sample' },
  ]);
  const invalid = ledgerSummary(18000, [
    { amount: Number.NaN, date: '2025-07-01', remark: 'Bad amount' },
    { amount: 900, date: 'not-a-date', remark: 'Bad date' },
    { amount: -50, date: '2025-07-02', remark: 'Negative' },
    { amount: 900, date: '2025-07-03', remark: 'Valid sample' },
  ]);

  assert.equal(missing.payableConfigured, false);
  assert.equal(missing.remaining, null);
  assert.equal(missing.visualPercent, 0);
  assert.equal(invalid.paid, 900);
  assert.equal(invalid.visualPaid >= 0, true);
  assert.equal(invalid.visualRemaining >= 0, true);
  assert.equal(Number.isNaN(invalid.rawPercent), false);
});
