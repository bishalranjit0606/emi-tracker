export function normalizeStatus(payment) {
  return payment?.status === 'accepted' ? 'accepted' : 'pending';
}

export function reviewAcceptance({ role, payment, revision, proofReady }) {
  if (role !== 'viewer') {
    return { ok: false, error: 'Only the friend can accept a payment.' };
  }
  if (!payment) {
    return { ok: false, error: 'Payment not found.' };
  }
  if (normalizeStatus(payment) === 'accepted') {
    return { ok: true, duplicate: true, payment };
  }
  if (normalizeStatus(payment) !== 'pending') {
    return { ok: false, error: 'This payment is not awaiting acceptance.' };
  }
  if (Number(payment.revision) !== Number(revision)) {
    return {
      ok: false,
      stale: true,
      error: 'This payment changed. Review the updated record before accepting.',
    };
  }
  if (!payment.proofPath && !payment.proofUrl) {
    return { ok: false, error: 'Payment proof is required before acceptance.' };
  }
  if (!proofReady) {
    return {
      ok: false,
      error: 'Open the screenshot and wait until it loads before accepting.',
    };
  }
  return { ok: true, duplicate: false, payment };
}

export function applyPreviewAcceptance(payment, acceptedAt) {
  return {
    ...payment,
    status: 'accepted',
    acceptedAt,
    revision: payment.revision,
  };
}
