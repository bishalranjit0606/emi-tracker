const nprFormatter = new Intl.NumberFormat('en-NP', {
  style: 'currency',
  currency: 'NPR',
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kathmandu',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

const shortDateFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kathmandu',
  day: 'numeric',
  month: 'short',
});

export function formatNpr(amount) {
  if (!Number.isFinite(amount)) {
    return 'NPR —';
  }
  return nprFormatter.format(amount);
}

export function formatCompactNpr(amount) {
  if (!Number.isFinite(amount)) {
    return '—';
  }
  const abs = Math.abs(amount);
  if (abs >= 100000) {
    return `${(amount / 100000).toFixed(abs >= 1000000 ? 0 : 1)}L`;
  }
  if (abs >= 1000) {
    const thousands = amount / 1000;
    const label = Number.isInteger(thousands)
      ? String(thousands)
      : thousands.toFixed(1);
    return `${label}k`;
  }
  return String(Math.round(amount));
}

export function formatDate(isoDate) {
  if (!isIsoDate(isoDate)) {
    return 'Unknown date';
  }
  return dateFormatter.format(new Date(`${isoDate}T00:00:00+05:45`));
}

export function formatShortDate(isoDate) {
  if (!isIsoDate(isoDate)) {
    return '';
  }
  return shortDateFormatter.format(new Date(`${isoDate}T00:00:00+05:45`));
}

export function isIsoDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export function isValidPayment(payment) {
  return Boolean(
    payment &&
    Number.isFinite(payment.amount) &&
    payment.amount > 0 &&
    isIsoDate(payment.date),
  );
}

export function validPayments(payments) {
  if (!Array.isArray(payments)) {
    return [];
  }
  return payments.filter(isValidPayment);
}

export function sumPayments(payments) {
  return validPayments(payments).reduce((total, payment) => total + payment.amount, 0);
}

export function isPayableConfigured(totalPayable) {
  return Number.isFinite(totalPayable) && totalPayable > 0;
}

export function remainingBalance(totalPayable, payments) {
  if (!isPayableConfigured(totalPayable)) {
    return null;
  }
  return totalPayable - sumPayments(payments);
}

export function progressPercent(totalPayable, payments) {
  if (!isPayableConfigured(totalPayable)) {
    return 0;
  }
  return (sumPayments(payments) / totalPayable) * 100;
}

export function formatProgress(percent) {
  if (!Number.isFinite(percent)) {
    return '0.00%';
  }
  return `${percent.toFixed(2)}%`;
}

export function ledgerSummary(totalPayable, payments) {
  const cleanPayments = validPayments(payments);
  const paid = sumPayments(cleanPayments);
  const payableConfigured = isPayableConfigured(totalPayable);
  const remaining = payableConfigured ? totalPayable - paid : null;
  const rawPercent = payableConfigured ? (paid / totalPayable) * 100 : 0;
  const safePercent = Number.isFinite(rawPercent)
    ? Math.round(rawPercent * 100) / 100
    : 0;
  const visualPercent = Math.min(Math.max(safePercent, 0), 100);
  const overpay = payableConfigured && paid > totalPayable ? paid - totalPayable : 0;
  const visualPaid = payableConfigured ? Math.min(Math.max(paid, 0), totalPayable) : 0;
  const visualRemaining = payableConfigured
    ? Math.max(totalPayable - visualPaid, 0)
    : 0;

  return {
    payments: cleanPayments,
    paid,
    remaining,
    rawPercent: safePercent,
    visualPercent,
    overpay,
    payableConfigured,
    visualPaid: Number.isFinite(visualPaid) ? visualPaid : 0,
    visualRemaining: Number.isFinite(visualRemaining) ? visualRemaining : 0,
  };
}

export function cumulativeJourney(payments) {
  const grouped = new Map();

  for (const payment of validPayments(payments)) {
    const current = grouped.get(payment.date) ?? 0;
    grouped.set(payment.date, current + payment.amount);
  }

  const dates = [...grouped.keys()].sort();
  let running = 0;

  return dates.map((date) => {
    const amount = grouped.get(date);
    running += amount;
    return {
      date,
      amount,
      cumulative: running,
    };
  });
}
