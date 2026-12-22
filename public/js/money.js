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

const dateTimeFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kathmandu',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
});

const longDateFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kathmandu',
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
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

export function formatLongDate(isoDate) {
  if (!isIsoDate(isoDate)) {
    return 'Unknown date';
  }
  return longDateFormatter.format(new Date(`${isoDate}T00:00:00+05:45`));
}

export function formatDateTime(isoTimestamp) {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) {
    return 'Unknown time';
  }
  return dateTimeFormatter.format(date);
}

export function paymentStatus(payment) {
  return payment?.status === 'accepted' ? 'accepted' : 'pending';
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

export function parseNprInput(value) {
  const text = String(value ?? '')
    .trim()
    .replace(/,/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(text)) {
    return null;
  }
  const paisa = toPaisa(text);
  if (!Number.isFinite(paisa) || paisa <= 0) {
    return null;
  }
  return fromPaisa(paisa);
}

export function toPaisa(amount) {
  return Math.round(Number(amount) * 100);
}

export function fromPaisa(paisa) {
  return paisa / 100;
}

export function sumPayments(payments) {
  const paisa = validPayments(payments).reduce(
    (total, payment) => total + toPaisa(payment.amount),
    0,
  );
  return fromPaisa(paisa);
}

export function isPayableConfigured(totalPayable) {
  return Number.isFinite(totalPayable) && totalPayable > 0;
}

export function remainingBalance(totalPayable, payments) {
  if (!isPayableConfigured(totalPayable)) {
    return null;
  }
  return fromPaisa(toPaisa(totalPayable) - toPaisa(sumPayments(payments)));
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
  const acceptedPayments = cleanPayments.filter(
    (payment) => paymentStatus(payment) === 'accepted',
  );
  const pendingPayments = cleanPayments.filter(
    (payment) => paymentStatus(payment) === 'pending',
  );
  const paid = sumPayments(cleanPayments);
  const acceptedPaid = sumPayments(acceptedPayments);
  const pendingAmount = sumPayments(pendingPayments);
  const payableConfigured = isPayableConfigured(totalPayable);
  const remaining = payableConfigured
    ? fromPaisa(toPaisa(totalPayable) - toPaisa(paid))
    : null;
  const confirmedRemaining = payableConfigured
    ? fromPaisa(toPaisa(totalPayable) - toPaisa(acceptedPaid))
    : null;
  const rawPercent = payableConfigured ? (paid / totalPayable) * 100 : 0;
  const acceptedPercent = payableConfigured ? (acceptedPaid / totalPayable) * 100 : 0;
  const safePercent = Number.isFinite(rawPercent)
    ? Math.round(rawPercent * 100) / 100
    : 0;
  const safeAcceptedPercent = Number.isFinite(acceptedPercent)
    ? Math.round(acceptedPercent * 100) / 100
    : 0;
  const visualPercent = Math.min(Math.max(safePercent, 0), 100);
  const overpay =
    payableConfigured && toPaisa(paid) > toPaisa(totalPayable)
      ? fromPaisa(toPaisa(paid) - toPaisa(totalPayable))
      : 0;
  const visualAccepted = payableConfigured
    ? Math.min(Math.max(acceptedPaid, 0), totalPayable)
    : 0;
  const visualPending = payableConfigured
    ? Math.min(Math.max(pendingAmount, 0), Math.max(totalPayable - visualAccepted, 0))
    : 0;
  const visualPaid = payableConfigured
    ? Math.min(visualAccepted + visualPending, totalPayable)
    : 0;
  const visualRemaining = payableConfigured
    ? Math.max(totalPayable - visualPaid, 0)
    : 0;

  return {
    payments: cleanPayments,
    paid,
    recordedPaid: paid,
    acceptedPaid,
    pendingAmount,
    remaining,
    recordedRemaining: remaining,
    confirmedRemaining,
    rawPercent: safePercent,
    acceptedPercent: safeAcceptedPercent,
    visualPercent,
    overpay,
    payableConfigured,
    visualPaid: Number.isFinite(visualPaid) ? visualPaid : 0,
    visualAccepted: Number.isFinite(visualAccepted) ? visualAccepted : 0,
    visualPending: Number.isFinite(visualPending) ? visualPending : 0,
    visualRemaining: Number.isFinite(visualRemaining) ? visualRemaining : 0,
  };
}

export function cumulativeJourney(payments) {
  const grouped = new Map();
  const acceptedGrouped = new Map();

  for (const payment of validPayments(payments)) {
    const current = grouped.get(payment.date) ?? 0;
    grouped.set(payment.date, current + toPaisa(payment.amount));
    if (paymentStatus(payment) === 'accepted') {
      const acceptedCurrent = acceptedGrouped.get(payment.date) ?? 0;
      acceptedGrouped.set(payment.date, acceptedCurrent + toPaisa(payment.amount));
    }
  }

  const dates = [...grouped.keys()].sort();
  let running = 0;
  let acceptedRunning = 0;

  return dates.map((date) => {
    const amount = grouped.get(date);
    const acceptedAmount = acceptedGrouped.get(date) ?? 0;
    running += amount;
    acceptedRunning += acceptedAmount;
    return {
      date,
      amount: fromPaisa(amount),
      acceptedAmount: fromPaisa(acceptedAmount),
      cumulative: fromPaisa(running),
      acceptedCumulative: fromPaisa(acceptedRunning),
    };
  });
}
