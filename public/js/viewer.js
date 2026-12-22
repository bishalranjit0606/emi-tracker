const dialog = () => document.querySelector('#proof-viewer');
const image = () => document.querySelector('#proof-viewer-image');
const status = () => document.querySelector('#proof-viewer-status');
const retry = () => document.querySelector('#proof-viewer-retry');
const stage = () => document.querySelector('#proof-viewer-stage');

let currentLoader;
let lastFocus;
let scale = 1;
let pinchStart = 0;

function setScale(next) {
  scale = Math.min(Math.max(next, 1), 4);
  image().style.transform = `scale(${scale})`;
}

function setViewerState(mode, message) {
  status().textContent = message;
  status().hidden = mode === 'ready';
  image().hidden = mode !== 'ready';
  retry().hidden = mode !== 'error';
}

async function loadCurrent() {
  setViewerState('loading', 'Loading screenshot…');
  image().removeAttribute('src');
  setScale(1);

  try {
    const url = await currentLoader();
    await new Promise((resolve, reject) => {
      image().onload = () => resolve();
      image().onerror = () => reject(new Error('Screenshot failed to load.'));
      image().src = url;
    });
    setViewerState('ready', '');
    return true;
  } catch {
    setViewerState('error', 'The screenshot could not be loaded.');
    return false;
  }
}

export function closeProofViewer() {
  const node = dialog();
  if (node.open) {
    node.close();
  }
  image().removeAttribute('src');
  lastFocus?.focus();
}

export async function openProofViewer(loader) {
  currentLoader = loader;
  lastFocus = document.activeElement;
  const node = dialog();
  if (!node.open) {
    node.showModal();
  }
  document.querySelector('#proof-viewer-close').focus();
  return loadCurrent();
}

export function bindProofViewer() {
  const node = dialog();
  document
    .querySelector('#proof-viewer-close')
    .addEventListener('click', closeProofViewer);
  retry().addEventListener('click', () => {
    loadCurrent();
  });
  document
    .querySelector('#proof-zoom-in')
    .addEventListener('click', () => setScale(scale + 0.25));
  document
    .querySelector('#proof-zoom-out')
    .addEventListener('click', () => setScale(scale - 0.25));

  node.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeProofViewer();
  });

  node.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeProofViewer();
    }
  });

  node.addEventListener('click', (event) => {
    if (event.target === node) {
      closeProofViewer();
    }
  });

  stage().addEventListener(
    'wheel',
    (event) => {
      if (!dialog().open) {
        return;
      }
      event.preventDefault();
      setScale(scale + (event.deltaY < 0 ? 0.15 : -0.15));
    },
    { passive: false },
  );

  stage().addEventListener('touchstart', (event) => {
    if (event.touches.length === 2) {
      const [a, b] = event.touches;
      pinchStart = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    }
  });

  stage().addEventListener('touchmove', (event) => {
    if (event.touches.length !== 2 || !pinchStart) {
      return;
    }
    event.preventDefault();
    const [a, b] = event.touches;
    const distance = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    setScale(scale * (distance / pinchStart));
    pinchStart = distance;
  });
}
