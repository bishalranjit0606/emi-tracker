export const previewLedgers = {
  default: {
    label: 'Design preview sample data',
    totalPayable: 48000,
    payments: [
      {
        id: 'preview-1',
        amount: 9600,
        date: '2025-11-03',
        remark: 'Sample installment',
      },
      {
        id: 'preview-2',
        amount: 4800,
        date: '2025-12-01',
        remark: 'Sample top-up',
      },
    ],
  },
  empty: {
    label: 'Design preview empty sample data',
    totalPayable: 48000,
    payments: [],
  },
  one: {
    label: 'Design preview single sample payment',
    totalPayable: 48000,
    payments: [
      {
        id: 'preview-1',
        amount: 9600,
        date: '2025-11-03',
        remark: 'Sample installment',
      },
    ],
  },
  complete: {
    label: 'Design preview completed sample data',
    totalPayable: 48000,
    payments: [
      {
        id: 'preview-1',
        amount: 24000,
        date: '2025-11-03',
        remark: 'Sample installment',
      },
      {
        id: 'preview-2',
        amount: 24000,
        date: '2025-12-01',
        remark: 'Sample closing payment',
      },
    ],
  },
  overpay: {
    label: 'Design preview overpayment sample data',
    totalPayable: 48000,
    payments: [
      {
        id: 'preview-1',
        amount: 30000,
        date: '2025-11-03',
        remark: 'Sample installment',
      },
      {
        id: 'preview-2',
        amount: 21000,
        date: '2025-12-01',
        remark: 'Sample extra payment',
      },
    ],
  },
  missing: {
    label: 'Design preview missing total sample data',
    totalPayable: null,
    payments: [
      {
        id: 'preview-1',
        amount: 9600,
        date: '2025-11-03',
        remark: 'Sample installment',
      },
    ],
  },
};

export const previewLedger = previewLedgers.default;

export function cloneLedger(ledger) {
  return {
    label: ledger.label,
    totalPayable: ledger.totalPayable,
    payments: ledger.payments.map((payment) => ({ ...payment })),
  };
}

export function previewLedgerFromSearch(search) {
  const name = new URLSearchParams(search).get('preview');
  return cloneLedger(previewLedgers[name] ?? previewLedgers.default);
}
