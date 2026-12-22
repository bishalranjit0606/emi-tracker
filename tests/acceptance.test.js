import assert from 'node:assert/strict';
import test from 'node:test';
import { applyPreviewAcceptance, reviewAcceptance } from '../public/js/acceptance.js';
import { ledgerSummary } from '../public/js/money.js';
import { sniffImageMime, validateProofFile } from '../public/js/proof.js';

const pending = {
  id: 'sample-1',
  amount: 1200,
  date: '2025-08-01',
  remark: 'Sample pending',
  status: 'pending',
  revision: 2,
  proofUrl: './assets/images/sample-proof.svg',
};

test('viewer can accept a pending payment after proof loads', () => {
  const result = reviewAcceptance({
    role: 'viewer',
    payment: pending,
    revision: 2,
    proofReady: true,
  });
  assert.equal(result.ok, true);
  assert.equal(result.duplicate, false);
});

test('admin cannot accept a payment', () => {
  const result = reviewAcceptance({
    role: 'admin',
    payment: pending,
    revision: 2,
    proofReady: true,
  });
  assert.equal(result.ok, false);
});

test('stale revision cannot be accepted', () => {
  const result = reviewAcceptance({
    role: 'viewer',
    payment: pending,
    revision: 1,
    proofReady: true,
  });
  assert.equal(result.ok, false);
  assert.equal(result.stale, true);
});

test('acceptance is blocked when proof did not load', () => {
  const result = reviewAcceptance({
    role: 'viewer',
    payment: pending,
    revision: 2,
    proofReady: false,
  });
  assert.equal(result.ok, false);
});

test('duplicate acceptance keeps the original record', () => {
  const accepted = applyPreviewAcceptance(pending, '2025-08-02T10:00:00+05:45');
  const result = reviewAcceptance({
    role: 'viewer',
    payment: accepted,
    revision: 2,
    proofReady: true,
  });
  assert.equal(result.ok, true);
  assert.equal(result.duplicate, true);
  assert.equal(accepted.acceptedAt, '2025-08-02T10:00:00+05:45');
});

test('acceptance does not increase recorded paid', () => {
  const before = ledgerSummary(10000, [pending]);
  const after = ledgerSummary(10000, [
    applyPreviewAcceptance(pending, '2025-08-02T10:00:00+05:45'),
  ]);
  assert.equal(before.recordedPaid, 1200);
  assert.equal(after.recordedPaid, 1200);
  assert.equal(before.acceptedPaid, 0);
  assert.equal(after.acceptedPaid, 1200);
  assert.equal(before.pendingAmount, 1200);
  assert.equal(after.pendingAmount, 0);
  assert.equal(before.confirmedRemaining, 10000);
  assert.equal(after.confirmedRemaining, 8800);
});

test('jpeg png and webp signatures are accepted', () => {
  assert.equal(
    sniffImageMime(Uint8Array.from([0xff, 0xd8, 0xff, 0, 0, 0, 0, 0, 0, 0, 0, 0])),
    'image/jpeg',
  );
  assert.equal(
    sniffImageMime(Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0, 0, 0, 0, 0, 0, 0, 0])),
    'image/png',
  );
  assert.equal(
    sniffImageMime(
      Uint8Array.from([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50]),
    ),
    'image/webp',
  );
});

test('svg and oversized files are rejected', () => {
  const svg = validateProofFile(
    { size: 120, type: 'image/svg+xml' },
    Uint8Array.from([0x3c, 0x73, 0x76, 0x67, 0, 0, 0, 0, 0, 0, 0, 0]),
  );
  const huge = validateProofFile(
    { size: 6 * 1024 * 1024, type: 'image/jpeg' },
    Uint8Array.from([0xff, 0xd8, 0xff, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
  );
  assert.match(svg, /JPEG, PNG, or WebP/);
  assert.match(huge, /5 MB/);
});
