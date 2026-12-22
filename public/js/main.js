import {
  destroyCharts,
  destroyJourneyChart,
  donutCenterLabel,
  journeyDetailText,
  renderDonutChart,
  renderJourneyChart,
  resizeCharts,
} from './charts.js';
import {
  cumulativeJourney,
  formatDate,
  formatNpr,
  formatProgress,
  ledgerSummary,
} from './money.js';
import { previewLedgerFromSearch } from './preview-data.js';

const loginView = document.querySelector('#login-view');
const appView = document.querySelector('#app-view');
const loginForm = document.querySelector('#login-form');
const loginError = document.querySelector('#keyword-error');
const keywordInput = document.querySelector('#keyword');
const keywordShell = document.querySelector('#keyword-shell');
const toggleKeyword = document.querySelector('#toggle-keyword');
const loginSubmit = document.querySelector('#login-submit');
const openPreview = document.querySelector('#open-preview');
const logoutButton = document.querySelector('#logout');
const loadingState = document.querySelector('#loading-state');
const errorState = document.querySelector('#error-state');
const dashboard = document.querySelector('#dashboard');
const paymentForm = document.querySelector('#payment-form');
const formError = document.querySelector('#form-error');
const formSuccess = document.querySelector('#form-success');

let activeLedger = previewLedgerFromSearch(window.location.search);

function show(element, visible) {
  element.hidden = !visible;
}

function setLoginError(message, invalid = false) {
  loginError.textContent = message;
  show(loginError, Boolean(message));
  keywordShell.classList.toggle('is-invalid', invalid);
  keywordInput.setAttribute('aria-invalid', invalid ? 'true' : 'false');
}

function setKeywordVisible(visible) {
  keywordInput.type = visible ? 'text' : 'password';
  toggleKeyword.setAttribute('aria-pressed', visible ? 'true' : 'false');
  toggleKeyword.setAttribute('aria-label', visible ? 'Hide keyword' : 'Show keyword');
  const icon = toggleKeyword.querySelector('.icon');
  icon.classList.toggle('icon-eye', !visible);
  icon.classList.toggle('icon-eye-slash', visible);
}

let loginSubmitting = false;

function setLoginBusy(busy) {
  loginSubmitting = busy;
  loginSubmit.disabled = busy;
  loginForm.setAttribute('aria-busy', busy ? 'true' : 'false');
}

function renderHistory(payments) {
  const list = document.querySelector('#history-list');
  const empty = document.querySelector('#empty-state');
  list.replaceChildren();

  if (!payments.length) {
    show(list, false);
    show(empty, true);
    return;
  }

  show(empty, false);
  show(list, true);

  const newestFirst = [...payments].sort((a, b) => b.date.localeCompare(a.date));

  for (const payment of newestFirst) {
    const item = document.createElement('li');
    item.className = 'history-row';

    const main = document.createElement('div');
    main.className = 'history-main';

    const iconWrap = document.createElement('span');
    iconWrap.className = 'history-icon';
    const icon = document.createElement('span');
    icon.className = 'icon icon-receipt';
    icon.setAttribute('aria-hidden', 'true');
    iconWrap.append(icon);

    const copy = document.createElement('div');
    copy.className = 'history-copy';
    const remark = document.createElement('strong');
    remark.textContent = payment.remark;
    const date = document.createElement('span');
    date.textContent = formatDate(payment.date);
    copy.append(remark, date);
    main.append(iconWrap, copy);

    const amount = document.createElement('span');
    amount.className = 'history-amount';
    amount.textContent = formatNpr(payment.amount);

    item.append(main, amount);
    list.append(item);
  }
}

function renderJourneySummary(points) {
  const list = document.querySelector('#journey-summary');
  list.replaceChildren();
  for (const point of points) {
    const item = document.createElement('li');
    item.textContent = journeyDetailText(point);
    list.append(item);
  }
}

async function renderLedger(ledger) {
  const summary = ledgerSummary(ledger.totalPayable, ledger.payments);
  const journey = cumulativeJourney(summary.payments);
  const remainingText = summary.payableConfigured
    ? formatNpr(Math.max(summary.remaining, 0))
    : 'Not set';

  document.querySelector('#paid-amount').textContent = formatNpr(summary.paid);
  document.querySelector('#remaining-amount').textContent = remainingText;
  document.querySelector('#payable-amount').textContent = summary.payableConfigured
    ? formatNpr(ledger.totalPayable)
    : 'Not set';
  document.querySelector('#donut-percent').textContent = donutCenterLabel(summary);
  const paymentCount = summary.payments.length;
  document.querySelector('#payment-count').textContent =
    `${paymentCount} sample ${paymentCount === 1 ? 'payment' : 'payments'}`;
  document.querySelector('#paid-support').textContent = summary.payments.length
    ? 'From sample payments'
    : 'No sample payments yet';

  const overpay = document.querySelector('#overpay-amount');
  if (summary.overpay > 0) {
    overpay.textContent = `Overpaid ${formatNpr(summary.overpay)}`;
    show(overpay, true);
  } else {
    overpay.textContent = '';
    show(overpay, false);
  }

  const chartSummary = document.querySelector('#chart-summary');
  if (!summary.payableConfigured) {
    chartSummary.textContent = `Total payable is not set. Sample payments add up to ${formatNpr(summary.paid)}.`;
  } else if (summary.overpay > 0) {
    chartSummary.textContent = `Paid ${formatNpr(summary.paid)} of ${formatNpr(ledger.totalPayable)}. Overpaid ${formatNpr(summary.overpay)}. The ring stays at 100%.`;
  } else {
    chartSummary.textContent = `Paid ${formatNpr(summary.paid)}. Remaining ${formatNpr(summary.remaining)}. ${formatProgress(summary.rawPercent)} repaid.`;
  }

  const reaction = document.querySelector('#reaction-caption');
  if (!summary.payments.length) {
    reaction.textContent = 'The wallet is waiting for the first sample payment.';
  } else if (summary.payableConfigured && summary.rawPercent >= 100) {
    reaction.textContent = 'Debt-free era unlocked.';
  } else {
    reaction.textContent = 'The wallet is healing.';
  }

  renderHistory(summary.payments);
  renderJourneySummary(journey);

  const journeyWrap = document.querySelector('#journey-chart-wrap');
  const journeyEmpty = document.querySelector('#journey-empty');
  const journeyNote = document.querySelector('#journey-note');
  const journeyDetail = document.querySelector('#journey-detail');

  await renderDonutChart(document.querySelector('#donut-chart'), summary);

  if (!journey.length) {
    destroyJourneyChart();
    show(journeyWrap, false);
    show(journeyEmpty, true);
    journeyNote.textContent = 'No sample payments yet';
    journeyDetail.textContent = '';
    return;
  }

  show(journeyEmpty, false);
  show(journeyWrap, true);
  journeyNote.textContent =
    journey.length === 1
      ? 'The repayment journey has started.'
      : 'Cumulative sample payments';

  await renderJourneyChart(
    document.querySelector('#journey-chart'),
    journey,
    (point) => {
      journeyDetail.textContent = journeyDetailText(point);
    },
  );
}

function openApp() {
  show(loginView, false);
  show(appView, true);
  show(dashboard, false);
  show(errorState, false);
  show(loadingState, true);
  activeLedger = previewLedgerFromSearch(window.location.search);

  window.setTimeout(async () => {
    try {
      await renderLedger(activeLedger);
      show(loadingState, false);
      show(dashboard, true);
      resizeCharts();
    } catch (error) {
      console.error(error);
      show(loadingState, false);
      show(errorState, true);
    }
  }, 280);
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (loginSubmitting) {
    return;
  }
  if (!keywordInput.value.trim()) {
    setLoginError('Enter your access keyword.', true);
    keywordInput.focus();
    return;
  }
  setLoginBusy(true);
  setLoginError(
    'Sign-in is not connected yet. Use Open design preview to review the screens.',
  );
  setLoginBusy(false);
});

keywordInput.addEventListener('input', () => {
  if (!loginError.hidden) {
    setLoginError('');
  }
});

toggleKeyword.addEventListener('click', () => {
  setKeywordVisible(keywordInput.type === 'password');
  keywordInput.focus();
});

openPreview.addEventListener('click', () => {
  setLoginError('');
  openApp();
});

logoutButton.addEventListener('click', () => {
  destroyCharts();
  show(appView, false);
  show(loginView, true);
  keywordInput.value = '';
  setKeywordVisible(false);
  setLoginBusy(false);
  setLoginError('');
  keywordInput.focus();
});

paymentForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  formSuccess.hidden = true;
  const amount = Number(document.querySelector('#pay-amount').value);
  const date = document.querySelector('#pay-date').value;
  const remark = document.querySelector('#pay-remark').value.trim();

  if (!Number.isFinite(amount) || amount <= 0) {
    formError.textContent = 'Enter an amount greater than zero.';
    formError.hidden = false;
    return;
  }
  if (!date) {
    formError.textContent = 'Choose a payment date.';
    formError.hidden = false;
    return;
  }
  if (!remark) {
    formError.textContent = 'Add a short remark.';
    formError.hidden = false;
    return;
  }

  formError.hidden = true;
  activeLedger.payments.push({
    id: `preview-${activeLedger.payments.length + 1}`,
    amount,
    date,
    remark,
  });
  await renderLedger(activeLedger);
  formSuccess.textContent =
    'Sample payment added to this preview. Nothing is saved yet.';
  formSuccess.hidden = false;
  paymentForm.reset();
});

window.addEventListener('resize', () => {
  resizeCharts();
});
