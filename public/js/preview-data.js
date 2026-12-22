const SAMPLE_PROOF = './assets/images/sample-proof.svg';

function samplePayment(payment) {
  return {
    status: 'pending',
    revision: 1,
    proofUrl: SAMPLE_PROOF,
    acceptedAt: null,
    ...payment,
  };
}

export const previewLedgers = {
  default: {
    label: 'Design preview sample data',
    totalPayable: 48000,
    payableLocked: true,
    payments: [
      samplePayment({
        id: 'preview-1',
        amount: 9600,
        date: '2025-11-03',
        remark: 'Sample installment',
        status: 'accepted',
        acceptedAt: '2025-11-04T09:15:00+05:45',
      }),
      samplePayment({
        id: 'preview-2',
        amount: 4800,
        date: '2025-12-01',
        remark: 'Sample top-up',
      }),
    ],
  },
  empty: {
    label: 'Design preview empty sample data',
    totalPayable: 48000,
    payableLocked: false,
    payments: [],
  },
  one: {
    label: 'Design preview single sample payment',
    totalPayable: 48000,
    payableLocked: false,
    payments: [
      samplePayment({
        id: 'preview-1',
        amount: 9600,
        date: '2025-11-03',
        remark: 'Sample installment',
      }),
    ],
  },
  complete: {
    label: 'Design preview completed sample data',
    totalPayable: 48000,
    payableLocked: true,
    payments: [
      samplePayment({
        id: 'preview-1',
        amount: 24000,
        date: '2025-11-03',
        remark: 'Sample installment',
        status: 'accepted',
        acceptedAt: '2025-11-04T09:15:00+05:45',
      }),
      samplePayment({
        id: 'preview-2',
        amount: 24000,
        date: '2025-12-01',
        remark: 'Sample closing payment',
        status: 'accepted',
        acceptedAt: '2025-12-02T18:40:00+05:45',
      }),
    ],
  },
  overpay: {
    label: 'Design preview overpayment sample data',
    totalPayable: 48000,
    payableLocked: true,
    payments: [
      samplePayment({
        id: 'preview-1',
        amount: 30000,
        date: '2025-11-03',
        remark: 'Sample installment',
        status: 'accepted',
        acceptedAt: '2025-11-04T09:15:00+05:45',
      }),
      samplePayment({
        id: 'preview-2',
        amount: 21000,
        date: '2025-12-01',
        remark: 'Sample extra payment',
      }),
    ],
  },
  missing: {
    label: 'Design preview missing total sample data',
    totalPayable: null,
    payableLocked: false,
    payments: [
      samplePayment({
        id: 'preview-1',
        amount: 9600,
        date: '2025-11-03',
        remark: 'Sample installment',
      }),
    ],
  },
};

export const previewLedger = previewLedgers.default;

export function cloneLedger(ledger) {
  return {
    label: ledger.label,
    totalPayable: ledger.totalPayable,
    payableLocked: Boolean(ledger.payableLocked),
    payments: ledger.payments.map((payment) => ({ ...payment })),
  };
}

export function previewRoleFromSearch(search) {
  const role = new URLSearchParams(search).get('role');
  return role === 'friend' || role === 'viewer' ? 'viewer' : 'admin';
}

export function previewLedgerFromSearch(search) {
  const name = new URLSearchParams(search).get('preview');
  return cloneLedger(previewLedgers[name] ?? previewLedgers.default);
}
