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

export function formatNpr(amount) {
  return nprFormatter.format(amount);
}

export function formatDate(isoDate) {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00+05:45`));
}

export function sumPayments(payments) {
  return payments.reduce((total, payment) => total + payment.amount, 0);
}

export function remainingBalance(totalPayable, payments) {
  return totalPayable - sumPayments(payments);
}

export function progressPercent(totalPayable, payments) {
  if (totalPayable <= 0) {
    return 0;
  }
  return (sumPayments(payments) / totalPayable) * 100;
}

export function formatProgress(percent) {
  return `${percent.toFixed(2)}%`;
}
