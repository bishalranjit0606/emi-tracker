import {
  formatDate,
  formatNpr,
  formatProgress,
  progressPercent,
  remainingBalance,
  sumPayments,
} from './money.js';
import { previewLedger } from './preview-data.js';

const loginView = document.querySelector('#login-view');
const appView = document.querySelector('#app-view');
const loginForm = document.querySelector('#login-form');
const loginError = document.querySelector('#login-error');
const keywordInput = document.querySelector('#keyword');
const openPreview = document.querySelector('#open-preview');
const logoutButton = document.querySelector('#logout');
const loadingState = document.querySelector('#loading-state');
const errorState = document.querySelector('#error-state');
const dashboard = document.querySelector('#dashboard');
const paymentForm = document.querySelector('#payment-form');
const formError = document.querySelector('#form-error');
const formSuccess = document.querySelector('#form-success');

function show(element, visible) {
  element.hidden = !visible;
}

function setLoginError(message) {
  loginError.textContent = message;
  show(loginError, Boolean(message));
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

  for (const payment of payments) {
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

function renderLedger(ledger) {
  const paid = sumPayments(ledger.payments);
  const remaining = remainingBalance(ledger.totalPayable, ledger.payments);
  const progress = progressPercent(ledger.totalPayable, ledger.payments);

  document.querySelector('#paid-amount').textContent = formatNpr(paid);
  document.querySelector('#remaining-amount').textContent = formatNpr(remaining);
  document.querySelector('#payable-amount').textContent = formatNpr(
    ledger.totalPayable,
  );
  document.querySelector('#progress-label').textContent = formatProgress(progress);
  document.querySelector('#payment-count').textContent =
    `${ledger.payments.length} sample payments`;
  const bar = document.querySelector('#progress-bar');
  bar.value = Math.min(progress, 100);
  bar.textContent = formatProgress(progress);
  renderHistory(ledger.payments);
}

function openApp() {
  show(loginView, false);
  show(appView, true);
  show(dashboard, false);
  show(errorState, false);
  show(loadingState, true);

  window.setTimeout(() => {
    try {
      renderLedger(previewLedger);
      show(loadingState, false);
      show(dashboard, true);
    } catch (error) {
      console.error(error);
      show(loadingState, false);
      show(errorState, true);
    }
  }, 280);
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!keywordInput.value.trim()) {
    setLoginError('Enter the keyword to continue.');
    keywordInput.focus();
    return;
  }
  setLoginError(
    'Sign-in is not connected yet. Use Open design preview to review the screens.',
  );
});

openPreview.addEventListener('click', () => {
  setLoginError('');
  openApp();
});

logoutButton.addEventListener('click', () => {
  show(appView, false);
  show(loginView, true);
  keywordInput.value = '';
  setLoginError('');
  keywordInput.focus();
});

paymentForm.addEventListener('submit', (event) => {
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
  formSuccess.textContent =
    'Form looks valid. Design preview does not save payments yet.';
  formSuccess.hidden = false;
});
