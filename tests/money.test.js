import assert from 'node:assert/strict';
import test from 'node:test';
import {
  formatProgress,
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
