import {
  acceptPayment,
  createPayment,
  deletePendingPayment,
  loadLedger,
  savePayable,
  signedProofUrl,
  updatePendingPayment,
} from './api.js';
import { applyPreviewAcceptance, reviewAcceptance } from './acceptance.js';
import {
  getSupabaseClient,
  loginWithKeyword,
  logout,
  resolveRole,
  restoreSession,
} from './auth.js?v=20261222d';
import {
  destroyCharts,
  destroyJourneyChart,
  donutCenterLabel,
  journeyDetailText,
  renderDonutChart,
  renderJourneyChart,
  resizeCharts,
} from './charts.js';
import { isSupabaseConfigured } from './config.js?v=20261222d';
import {
  cumulativeJourney,
  formatDate,
  formatDateTime,
  formatLongDate,
  formatNpr,
  formatProgress,
  ledgerSummary,
  parseNprInput,
  paymentStatus,
} from './money.js';
import { previewLedgerFromSearch, previewRoleFromSearch } from './preview-data.js';
import { sniffImageMime, validateProofFile } from './proof.js';
import { bindProofViewer, openProofViewer } from './viewer.js';

const bootView = document.querySelector('#boot-view');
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
const refreshButton = document.querySelector('#refresh');
const loadingState = document.querySelector('#loading-state');
const errorState = document.querySelector('#error-state');
const dashboard = document.querySelector('#dashboard');
const paymentForm = document.querySelector('#payment-form');
const payableForm = document.querySelector('#payable-form');
const formError = document.querySelector('#form-error');
const formSuccess = document.querySelector('#form-success');
const proofInput = document.querySelector('#pay-proof');
const cameraInput = document.querySelector('#pay-proof-camera');
const proofPreview = document.querySelector('#proof-preview');
const proofPreviewImage = document.querySelector('#proof-preview-image');
const adminPanel = document.querySelector('#admin-panel');
const previewBanner = document.querySelector('#preview-banner');
const previewRole = document.querySelector('#preview-role');

let supabase = null;
let sessionMode = 'preview';
let currentRole = 'admin';
let activeLedger = previewLedgerFromSearch(window.location.search);
let selectedProof = null;
let reviewPaymentId = null;
let reviewProofReady = false;
let loginSubmitting = false;
let paymentSubmitting = false;

function show(element, visible) {
  element.hidden = !visible;
}

function previewAllowed() {
  return new URLSearchParams(window.location.search).has('preview');
}

function setSkipTarget(href) {
  document.querySelector('.skip-link').setAttribute('href', href);
}

function serviceMessage(error) {
  const message = String(error?.message ?? '');
  const code = String(error?.code ?? '');
  const combined = `${code} ${message}`;
  if (/too many/i.test(message)) {
    return message;
  }
  if (/not allowed/i.test(message)) {
    return 'This account is not allowed to use EMI Tracker.';
  }
  if (/PGRST205|schema cache|Could not find the table/i.test(combined)) {
    return 'The private ledger is not ready yet. Try again later.';
  }
  if (/failed to load|network|fetch|could not reach|Supabase library/i.test(message)) {
    return 'Could not reach the sign-in service. Try again.';
  }
  return '';
}

function setPageTitle(view) {
  if (view === 'login') {
    document.title = 'EMI Tracker — Sign in';
    return;
  }
  document.title =
    currentRole === 'admin'
      ? 'EMI Tracker — Manage payments'
      : 'EMI Tracker — Repayment overview';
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

function setLoginBusy(busy) {
  loginSubmitting = busy;
  loginSubmit.disabled = busy;
  loginForm.setAttribute('aria-busy', busy ? 'true' : 'false');
}

function findPayment(id) {
  return activeLedger.payments.find((payment) => payment.id === id);
}

async function proofUrlFor(payment) {
  if (payment.proofUrl) {
    return payment.proofUrl;
  }
  if (sessionMode === 'live' && payment.proofPath) {
    return signedProofUrl(supabase, payment.proofPath);
  }
  throw new Error('Screenshot is not available.');
}

async function readProofFile(file) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const error = validateProofFile(file, bytes);
  if (error) {
    throw new Error(error);
  }
  return {
    file,
    bytes,
    mimeType: sniffImageMime(bytes),
    previewUrl: URL.createObjectURL(file),
  };
}

function clearSelectedProof() {
  if (selectedProof?.previewUrl) {
    URL.revokeObjectURL(selectedProof.previewUrl);
  }
  selectedProof = null;
  proofInput.value = '';
  cameraInput.value = '';
  const editId = document.querySelector('#edit-payment-id').value;
  const existing = editId ? findPayment(editId) : null;
  if (existing) {
    restoreExistingProof(existing);
    return;
  }
  proofPreviewImage.removeAttribute('src');
  show(proofPreview, false);
  show(document.querySelector('#proof-clear'), true);
}

async function restoreExistingProof(payment) {
  try {
    const url = await proofUrlFor(payment);
    proofPreviewImage.src = url;
    proofPreviewImage.alt = 'Current payment screenshot';
    show(proofPreview, true);
    show(document.querySelector('#proof-clear'), false);
  } catch {
    proofPreviewImage.removeAttribute('src');
    show(proofPreview, false);
    show(document.querySelector('#proof-clear'), true);
  }
}

async function setSelectedProof(file) {
  try {
    const next = await readProofFile(file);
    clearSelectedProof();
    selectedProof = next;
    proofPreviewImage.src = next.previewUrl;
    proofPreviewImage.alt = 'Selected payment screenshot preview';
    show(proofPreview, true);
    show(document.querySelector('#proof-clear'), true);
    formError.hidden = true;
  } catch (error) {
    clearSelectedProof();
    formError.textContent = error.message;
    formError.hidden = false;
  }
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
    const accepted = paymentStatus(payment) === 'accepted';
    const item = document.createElement('li');
    item.className = `history-row ${accepted ? 'is-accepted' : 'is-pending'}`;

    const main = document.createElement('div');
    main.className = 'history-main';

    const thumb = document.createElement('button');
    thumb.type = 'button';
    thumb.className = 'proof-thumb';
    thumb.setAttribute('aria-label', `View proof for ${formatNpr(payment.amount)}`);
    const image = document.createElement('img');
    image.alt = '';
    image.loading = 'lazy';
    proofUrlFor(payment)
      .then((url) => {
        image.src = url;
      })
      .catch(() => {
        thumb.classList.add('is-error');
        thumb.textContent = 'Proof unavailable';
      });
    if (!thumb.classList.contains('is-error')) {
      thumb.append(image);
    }
    thumb.addEventListener('click', () => {
      openProofViewer(() => proofUrlFor(payment));
    });

    const copy = document.createElement('div');
    copy.className = 'history-copy';
    const remark = document.createElement('strong');
    remark.textContent = payment.remark || 'Payment';
    const date = document.createElement('span');
    date.textContent = `Payment date: ${formatDate(payment.date)}`;
    const status = document.createElement('span');
    status.className = 'history-status';
    status.textContent = accepted ? 'Accepted' : 'Awaiting acceptance';
    copy.append(remark, date, status);
    if (accepted && payment.acceptedAt) {
      const acceptedOn = document.createElement('span');
      acceptedOn.textContent = `Accepted on: ${formatDateTime(payment.acceptedAt)}`;
      copy.append(acceptedOn);
    }
    main.append(thumb, copy);

    const side = document.createElement('div');
    side.className = 'history-side';
    const amount = document.createElement('span');
    amount.className = 'history-amount';
    amount.textContent = formatNpr(payment.amount);
    const icon = document.createElement('span');
    icon.className = `icon ${accepted ? 'icon-shield' : 'icon-clock'}`;
    icon.setAttribute('aria-hidden', 'true');
    side.append(amount, icon);

    const actions = document.createElement('div');
    actions.className = 'history-actions';
    const view = document.createElement('button');
    view.type = 'button';
    view.className = 'btn btn-secondary';
    view.textContent = 'View proof';
    view.addEventListener('click', () => openProofViewer(() => proofUrlFor(payment)));
    actions.append(view);

    if (!accepted && currentRole === 'viewer') {
      const review = document.createElement('button');
      review.type = 'button';
      review.className = 'btn btn-primary';
      review.textContent = 'Accept payment';
      review.addEventListener('click', () => openReview(payment.id));
      actions.append(review);
    }

    if (!accepted && currentRole === 'admin') {
      const edit = document.createElement('button');
      edit.type = 'button';
      edit.className = 'btn btn-secondary';
      edit.textContent = 'Edit';
      edit.addEventListener('click', () => startEdit(payment));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'btn btn-secondary';
      remove.textContent = 'Delete';
      remove.addEventListener('click', () => removePayment(payment));
      actions.append(edit, remove);
    }

    item.append(main, side, actions);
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

function syncRoleUi() {
  const live = sessionMode === 'live';
  previewBanner.textContent = live
    ? 'Signed in. Amounts come from the private ledger.'
    : 'Design preview. Amounts below are sample data, not real records.';
  show(previewRole, !live);
  show(adminPanel, currentRole === 'admin');
  document.querySelector('#admin-support').textContent = live
    ? 'New payments stay pending until the friend accepts them.'
    : 'Adds a sample payment in this preview only.';
  document
    .querySelector('#preview-admin')
    .setAttribute('aria-pressed', currentRole === 'admin' ? 'true' : 'false');
  document
    .querySelector('#preview-friend')
    .setAttribute('aria-pressed', currentRole === 'viewer' ? 'true' : 'false');

  const payableInput = document.querySelector('#total-payable');
  const locked = Boolean(activeLedger.payableLocked);
  payableInput.disabled = locked;
  document.querySelector('#payable-submit').disabled = locked;
  show(document.querySelector('#payable-lock-note'), locked);
  if (activeLedger.totalPayable) {
    payableInput.value = String(activeLedger.totalPayable);
  }
}

async function renderLedger(ledger) {
  const summary = ledgerSummary(ledger.totalPayable, ledger.payments);
  const journey = cumulativeJourney(summary.payments);
  const remainingText = summary.payableConfigured
    ? formatNpr(Math.max(summary.recordedRemaining, 0))
    : 'Not set';
  const confirmedText = summary.payableConfigured
    ? formatNpr(Math.max(summary.confirmedRemaining, 0))
    : 'Not set';

  document.querySelector('#paid-amount').textContent = formatNpr(summary.recordedPaid);
  document.querySelector('#accepted-amount').textContent = formatNpr(
    summary.acceptedPaid,
  );
  document.querySelector('#pending-amount').textContent = formatNpr(
    summary.pendingAmount,
  );
  document.querySelector('#remaining-amount').textContent = remainingText;
  document.querySelector('#confirmed-remaining').textContent = confirmedText;
  document.querySelector('#payable-amount').textContent = summary.payableConfigured
    ? formatNpr(ledger.totalPayable)
    : 'Not set';
  document.querySelector('#donut-percent').textContent = donutCenterLabel(summary);
  const paymentCount = summary.payments.length;
  document.querySelector('#payment-count').textContent =
    `${paymentCount} ${paymentCount === 1 ? 'payment' : 'payments'}`;
  document.querySelector('#paid-support').textContent = summary.payments.length
    ? 'Recorded total, including payments still awaiting acceptance'
    : 'No payments yet';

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
    chartSummary.textContent = `Total payable is not set. Recorded payments add up to ${formatNpr(summary.recordedPaid)}.`;
  } else if (summary.overpay > 0) {
    chartSummary.textContent = `Recorded ${formatNpr(summary.recordedPaid)} of ${formatNpr(ledger.totalPayable)}. Accepted ${formatNpr(summary.acceptedPaid)}. Overpaid ${formatNpr(summary.overpay)}.`;
  } else {
    chartSummary.textContent = `Recorded ${formatNpr(summary.recordedPaid)}. Accepted ${formatNpr(summary.acceptedPaid)}. Awaiting acceptance ${formatNpr(summary.pendingAmount)}. Recorded remaining ${formatNpr(summary.recordedRemaining)}. Confirmed remaining ${formatNpr(summary.confirmedRemaining)}. ${formatProgress(summary.rawPercent)} recorded.`;
  }

  const reaction = document.querySelector('#reaction-caption');
  if (!summary.payments.length) {
    reaction.textContent = 'The wallet is waiting for the first payment.';
  } else if (summary.payableConfigured && summary.acceptedPercent >= 100) {
    reaction.textContent = 'Debt-free era unlocked.';
  } else {
    reaction.textContent = 'The wallet is healing.';
  }

  syncRoleUi();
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
    journeyNote.textContent = 'No payments yet';
    journeyDetail.textContent = '';
    return;
  }

  show(journeyEmpty, false);
  show(journeyWrap, true);
  journeyNote.textContent =
    journey.length === 1
      ? 'The repayment journey has started.'
      : 'Recorded and accepted totals by payment date';

  await renderJourneyChart(
    document.querySelector('#journey-chart'),
    journey,
    (point) => {
      journeyDetail.textContent = journeyDetailText(point);
    },
  );
}

async function refreshLedger() {
  show(dashboard, false);
  show(errorState, false);
  show(loadingState, true);
  try {
    if (sessionMode === 'live') {
      activeLedger = await loadLedger(supabase);
    }
    await renderLedger(activeLedger);
    show(loadingState, false);
    show(dashboard, true);
    resizeCharts();
  } catch (error) {
    console.error(error);
    show(loadingState, false);
    document.querySelector('#error-copy').textContent =
      serviceMessage(error) || 'The ledger could not be shown.';
    show(errorState, true);
  }
}

async function openApp({ mode, role }) {
  sessionMode = mode;
  currentRole = role;
  show(bootView, false);
  show(loginView, false);
  show(appView, true);
  if (mode === 'preview') {
    activeLedger = previewLedgerFromSearch(window.location.search);
    currentRole = role ?? previewRoleFromSearch(window.location.search);
  }
  setPageTitle('app');
  setSkipTarget('#main');
  await refreshLedger();
}

function clearPrivateState() {
  destroyCharts();
  clearSelectedProof();
  activeLedger = {
    label: '',
    totalPayable: null,
    payableLocked: false,
    payments: [],
  };
  reviewPaymentId = null;
  reviewProofReady = false;
  document.querySelector('#history-list').replaceChildren();
  document.querySelector('#journey-summary').replaceChildren();
  document.querySelector('#proof-viewer-image').removeAttribute('src');
}

function showLogin() {
  clearPrivateState();
  show(bootView, false);
  show(appView, false);
  show(loginView, true);
  setPageTitle('login');
  setSkipTarget('#login-title');
  show(openPreview, previewAllowed());
  keywordInput.value = '';
  setKeywordVisible(false);
  setLoginBusy(false);
  setLoginError('');
}

function loginFailureMessage(error) {
  return serviceMessage(error) || 'Incorrect keyword.';
}

async function openReview(paymentId) {
  const payment = findPayment(paymentId);
  if (!payment) {
    return;
  }
  reviewPaymentId = paymentId;
  reviewProofReady = false;
  document.querySelector('#review-amount').textContent = formatNpr(payment.amount);
  document.querySelector('#review-date').textContent = formatLongDate(payment.date);
  document.querySelector('#review-remark').textContent = payment.remark || 'None';
  document.querySelector('#review-status').textContent =
    paymentStatus(payment) === 'accepted' ? 'Accepted' : 'Awaiting acceptance';
  document.querySelector('#review-proof-error').hidden = true;
  document.querySelector('#review-accept').disabled = true;
  document.querySelector('#review-dialog').showModal();
}

async function confirmAcceptance() {
  const payment = findPayment(reviewPaymentId);
  const result = reviewAcceptance({
    role: currentRole,
    payment,
    revision: payment?.revision,
    proofReady: reviewProofReady,
  });
  const confirmError = document.querySelector('#confirm-error');
  if (!result.ok) {
    confirmError.textContent = result.error;
    confirmError.hidden = false;
    return;
  }

  try {
    if (sessionMode === 'live') {
      await acceptPayment(supabase, payment);
      await refreshLedger();
    } else if (!result.duplicate) {
      Object.assign(payment, applyPreviewAcceptance(payment, new Date().toISOString()));
      if (activeLedger.payments.some((item) => paymentStatus(item) === 'accepted')) {
        activeLedger.payableLocked = true;
      }
      await renderLedger(activeLedger);
    }
    document.querySelector('#confirm-dialog').close();
    document.querySelector('#review-dialog').close();
    formSuccess.textContent = 'Payment accepted. The record is now locked.';
    formSuccess.hidden = false;
  } catch (error) {
    confirmError.textContent = error.message || 'Acceptance failed.';
    confirmError.hidden = false;
  }
}

function startEdit(payment) {
  document.querySelector('#edit-payment-id').value = payment.id;
  document.querySelector('#pay-amount').value = String(payment.amount);
  document.querySelector('#pay-date').value = payment.date;
  document.querySelector('#pay-remark').value = payment.remark || '';
  document.querySelector('#payment-submit').textContent = 'Save changes';
  clearSelectedProof();
  paymentForm.scrollIntoView({ block: 'start' });
}

async function removePayment(payment) {
  if (!window.confirm('Delete this pending payment?')) {
    return;
  }
  try {
    if (sessionMode === 'live') {
      await deletePendingPayment(supabase, payment);
      await refreshLedger();
    } else {
      activeLedger.payments = activeLedger.payments.filter(
        (item) => item.id !== payment.id,
      );
      await renderLedger(activeLedger);
    }
  } catch (error) {
    formError.textContent = error.message || 'Payment could not be deleted.';
    formError.hidden = false;
  }
}

loginForm.addEventListener('submit', async (event) => {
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
  if (!isSupabaseConfigured()) {
    setLoginError('Sign-in is not connected yet. Try again later.');
    setLoginBusy(false);
    return;
  }

  try {
    supabase = await getSupabaseClient();
    const user = await loginWithKeyword(supabase, keywordInput.value);
    const role = await resolveRole(supabase, user.id);
    keywordInput.value = '';
    await openApp({ mode: 'live', role });
  } catch (error) {
    await logout(supabase);
    setLoginError(loginFailureMessage(error), true);
  } finally {
    setLoginBusy(false);
  }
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
  if (!previewAllowed()) {
    return;
  }
  setLoginError('');
  openApp({ mode: 'preview', role: previewRoleFromSearch(window.location.search) });
});

document.querySelector('#preview-admin').addEventListener('click', async () => {
  currentRole = 'admin';
  setPageTitle('app');
  await renderLedger(activeLedger);
});

document.querySelector('#preview-friend').addEventListener('click', async () => {
  currentRole = 'viewer';
  setPageTitle('app');
  await renderLedger(activeLedger);
});

logoutButton.addEventListener('click', async () => {
  if (sessionMode === 'live') {
    await logout(supabase);
  }
  sessionMode = 'preview';
  currentRole = 'admin';
  showLogin();
  keywordInput.focus();
});

refreshButton.addEventListener('click', () => {
  refreshLedger();
});

document.querySelector('#error-retry').addEventListener('click', () => {
  refreshLedger();
});

proofInput.addEventListener('change', () => {
  if (proofInput.files[0]) {
    setSelectedProof(proofInput.files[0]);
  }
});

cameraInput.addEventListener('change', () => {
  if (cameraInput.files[0]) {
    setSelectedProof(cameraInput.files[0]);
  }
});

document.querySelector('#proof-clear').addEventListener('click', () => {
  clearSelectedProof();
});

const proofDrop = document.querySelector('#proof-drop');
proofDrop.addEventListener('dragover', (event) => {
  event.preventDefault();
});
proofDrop.addEventListener('drop', (event) => {
  event.preventDefault();
  const file = event.dataTransfer?.files?.[0];
  if (file) {
    setSelectedProof(file);
  }
});

payableForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const payableError = document.querySelector('#payable-error');
  const amount = parseNprInput(document.querySelector('#total-payable').value);
  if (amount == null) {
    payableError.textContent = 'Enter a total payable amount greater than zero.';
    payableError.hidden = false;
    return;
  }
  if (activeLedger.payableLocked) {
    payableError.textContent =
      'Total payable is locked after the first accepted payment.';
    payableError.hidden = false;
    return;
  }
  payableError.hidden = true;
  try {
    if (sessionMode === 'live') {
      await savePayable(supabase, amount);
      await refreshLedger();
    } else {
      activeLedger.totalPayable = amount;
      await renderLedger(activeLedger);
    }
  } catch (error) {
    payableError.textContent = error.message || 'Total payable could not be saved.';
    payableError.hidden = false;
  }
});

paymentForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (paymentSubmitting) {
    return;
  }
  formSuccess.hidden = true;
  const amount = parseNprInput(document.querySelector('#pay-amount').value);
  const date = document.querySelector('#pay-date').value;
  const remark = document.querySelector('#pay-remark').value.trim();
  const editId = document.querySelector('#edit-payment-id').value;
  const existing = editId ? findPayment(editId) : null;

  if (amount == null) {
    formError.textContent = 'Enter an amount greater than zero.';
    formError.hidden = false;
    return;
  }
  if (!date) {
    formError.textContent = 'Choose a payment date.';
    formError.hidden = false;
    return;
  }
  if (!existing && !selectedProof) {
    formError.textContent = 'Add a payment screenshot.';
    formError.hidden = false;
    return;
  }

  paymentSubmitting = true;
  document.querySelector('#payment-submit').disabled = true;
  show(document.querySelector('#proof-progress'), sessionMode === 'live');
  formError.hidden = true;

  try {
    if (sessionMode === 'live') {
      if (existing) {
        await updatePendingPayment(supabase, existing, {
          amount,
          date,
          remark,
          file: selectedProof?.file,
          mimeType: selectedProof?.mimeType,
          bytes: selectedProof?.bytes,
        });
      } else {
        await createPayment(supabase, {
          amount,
          date,
          remark,
          file: selectedProof.file,
          mimeType: selectedProof.mimeType,
          bytes: selectedProof.bytes,
        });
      }
      await refreshLedger();
    } else if (existing) {
      existing.amount = amount;
      existing.date = date;
      existing.remark = remark;
      existing.revision += 1;
      if (selectedProof) {
        existing.proofUrl = selectedProof.previewUrl;
      }
      await renderLedger(activeLedger);
    } else {
      activeLedger.payments.push({
        id: `preview-${crypto.randomUUID()}`,
        amount,
        date,
        remark,
        status: 'pending',
        revision: 1,
        proofUrl: selectedProof.previewUrl,
        acceptedAt: null,
      });
      await renderLedger(activeLedger);
    }
    formSuccess.textContent =
      sessionMode === 'live'
        ? 'Payment saved as awaiting acceptance.'
        : 'Sample payment added to this preview. Nothing is saved yet.';
    formSuccess.hidden = false;
    paymentForm.reset();
    document.querySelector('#edit-payment-id').value = '';
    document.querySelector('#payment-submit').innerHTML =
      '<span class="icon icon-plus" aria-hidden="true"></span> Save payment';
    clearSelectedProof();
  } catch (error) {
    formError.textContent = error.message || 'Payment could not be saved.';
    formError.hidden = false;
  } finally {
    paymentSubmitting = false;
    document.querySelector('#payment-submit').disabled = false;
    show(document.querySelector('#proof-progress'), false);
  }
});

document.querySelector('#review-proof').addEventListener('click', async () => {
  const payment = findPayment(reviewPaymentId);
  const errorNode = document.querySelector('#review-proof-error');
  const loaded = await openProofViewer(() => proofUrlFor(payment));
  reviewProofReady = loaded;
  document.querySelector('#review-accept').disabled = !loaded;
  if (!loaded) {
    errorNode.textContent =
      'The screenshot must load before this payment can be accepted.';
    errorNode.hidden = false;
  } else {
    errorNode.hidden = true;
  }
});

document.querySelector('#review-accept').addEventListener('click', () => {
  const payment = findPayment(reviewPaymentId);
  document.querySelector('#confirm-copy').textContent =
    `You are acknowledging ${formatNpr(payment.amount)} paid on ${formatLongDate(payment.date)}.`;
  document.querySelector('#confirm-error').hidden = true;
  document.querySelector('#review-dialog').close();
  document.querySelector('#confirm-dialog').showModal();
});

document.querySelector('#confirm-cancel').addEventListener('click', () => {
  document.querySelector('#confirm-dialog').close();
  document.querySelector('#review-dialog').showModal();
});

document.querySelector('#confirm-receipt').addEventListener('click', () => {
  confirmAcceptance();
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && !appView.hidden) {
    refreshLedger();
  }
});

window.addEventListener('resize', () => {
  resizeCharts();
});

bindProofViewer();

async function start() {
  show(bootView, true);
  show(loginView, false);
  show(appView, false);
  setPageTitle('login');
  setSkipTarget('#boot-title');
  show(openPreview, previewAllowed());

  if (!isSupabaseConfigured()) {
    showLogin();
    return;
  }

  try {
    supabase = await getSupabaseClient();
    const user = await restoreSession(supabase);
    if (!user) {
      showLogin();
      return;
    }
    const role = await resolveRole(supabase, user.id);
    await openApp({ mode: 'live', role });
  } catch (error) {
    console.error(error);
    await logout(supabase);
    showLogin();
    setLoginError(
      serviceMessage(error) ||
        'The saved session could not be restored. Sign in again.',
    );
  }
}

start();
