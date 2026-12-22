import {
  formatCompactNpr,
  formatDate,
  formatNpr,
  formatProgress,
  formatShortDate,
} from './money.js';

const PAY = '#237d55';
const PENDING = '#eacb79';
const REMAIN = '#d5ddd6';
const TEXT = '#17251f';
const MUTED = '#5c6a62';
const GRID = '#e7ece7';
const FONT = 'Manrope, Avenir Next, Segoe UI, sans-serif';

let chartLoader;
let donutChart;
let journeyChart;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function loadChartLibrary() {
  if (window.Chart) {
    return Promise.resolve(window.Chart);
  }
  if (!chartLoader) {
    chartLoader = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = './assets/vendor/chart.umd.min.js';
      script.async = true;
      script.onload = () => {
        if (!window.Chart) {
          reject(new Error('Chart library did not load.'));
          return;
        }
        window.Chart.defaults.font.family = FONT;
        window.Chart.defaults.color = MUTED;
        resolve(window.Chart);
      };
      script.onerror = () => reject(new Error('Chart library failed to load.'));
      document.head.append(script);
    });
  }
  return chartLoader;
}

export function destroyCharts() {
  donutChart?.destroy();
  journeyChart?.destroy();
  donutChart = undefined;
  journeyChart = undefined;
}

export function destroyJourneyChart() {
  journeyChart?.destroy();
  journeyChart = undefined;
}

export function resizeCharts() {
  donutChart?.resize();
  journeyChart?.resize();
}

export async function renderDonutChart(canvas, summary) {
  const Chart = await loadChartLibrary();
  donutChart?.destroy();

  const accepted = summary.payableConfigured ? summary.visualAccepted : 0;
  const pending = summary.payableConfigured ? summary.visualPending : 0;
  const remaining = summary.payableConfigured ? summary.visualRemaining : 1;
  const emptyRing =
    !summary.payableConfigured || (accepted === 0 && pending === 0 && remaining === 0);

  donutChart = new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels: ['Accepted', 'Awaiting acceptance', 'Remaining'],
      datasets: [
        {
          data: emptyRing ? [0, 0, 1] : [accepted, pending, remaining],
          backgroundColor: emptyRing
            ? [REMAIN, REMAIN, REMAIN]
            : [PAY, PENDING, REMAIN],
          borderWidth: 0,
          hoverOffset: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '74%',
      animation: prefersReducedMotion() ? false : { duration: 220 },
      plugins: {
        legend: { display: false },
        tooltip: { enabled: false },
      },
    },
  });

  return donutChart;
}

export async function renderJourneyChart(canvas, points, onSelect) {
  const Chart = await loadChartLibrary();
  journeyChart?.destroy();

  const peak = Math.max(...points.map((point) => point.cumulative), 0);

  journeyChart = new Chart(canvas, {
    type: 'line',
    data: {
      labels: points.map((point) => formatShortDate(point.date)),
      datasets: [
        {
          label: 'Recorded',
          data: points.map((point) => point.cumulative),
          borderColor: PAY,
          backgroundColor: 'rgb(35 125 85 / 12%)',
          fill: true,
          stepped: 'after',
          tension: 0,
          borderWidth: 2.5,
          pointRadius: points.length === 1 ? 6 : 4,
          pointHoverRadius: 7,
          pointBackgroundColor: '#ffffff',
          pointBorderColor: PAY,
          pointBorderWidth: 2,
        },
        {
          label: 'Accepted',
          data: points.map((point) => point.acceptedCumulative),
          borderColor: '#123d2d',
          backgroundColor: 'transparent',
          fill: false,
          stepped: 'after',
          tension: 0,
          borderWidth: 2,
          borderDash: [5, 4],
          pointRadius: points.length === 1 ? 5 : 3,
          pointHoverRadius: 6,
          pointBackgroundColor: '#ffffff',
          pointBorderColor: '#123d2d',
          pointBorderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: prefersReducedMotion() ? false : { duration: 220 },
      layout: { padding: { top: 8, right: 6 } },
      interaction: {
        mode: 'nearest',
        intersect: false,
      },
      plugins: {
        legend: {
          display: true,
          labels: {
            color: MUTED,
            boxWidth: 12,
            font: { family: FONT, size: 11, weight: 600 },
          },
        },
        tooltip: {
          backgroundColor: '#ffffff',
          titleColor: TEXT,
          bodyColor: TEXT,
          borderColor: '#dfe5df',
          borderWidth: 1,
          displayColors: true,
          padding: 10,
          callbacks: {
            title(items) {
              const point = points[items[0].dataIndex];
              return formatDate(point.date);
            },
            label(item) {
              const point = points[item.dataIndex];
              if (item.datasetIndex === 1) {
                return `Accepted total ${formatNpr(point.acceptedCumulative)}`;
              }
              return [
                `Paid ${formatNpr(point.amount)}`,
                `Recorded total ${formatNpr(point.cumulative)}`,
              ];
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: MUTED,
            maxRotation: 0,
            autoSkip: true,
            maxTicksLimit: 4,
            font: { family: FONT, size: 11, weight: 600 },
          },
          border: { display: false },
        },
        y: {
          beginAtZero: true,
          suggestedMax: peak > 0 ? peak * 1.22 : 1,
          grid: { color: GRID, drawTicks: false },
          ticks: {
            color: MUTED,
            maxTicksLimit: 4,
            padding: 6,
            font: { family: FONT, size: 11, weight: 600 },
            callback(value) {
              return formatCompactNpr(value);
            },
          },
          border: { display: false },
        },
      },
      onClick(_event, elements) {
        if (!elements.length) {
          return;
        }
        onSelect(points[elements[0].index]);
      },
    },
  });

  if (points.length) {
    onSelect(points[points.length - 1]);
  }

  return journeyChart;
}

export function journeyDetailText(point) {
  if (!point) {
    return 'Tap a point to see the date, payment, and total paid.';
  }
  return `${formatDate(point.date)} · Paid ${formatNpr(point.amount)} · Recorded ${formatNpr(point.cumulative)} · Accepted ${formatNpr(point.acceptedCumulative)}`;
}

export function donutCenterLabel(summary) {
  if (!summary.payableConfigured) {
    return '—';
  }
  return formatProgress(summary.visualPercent).replace('.00%', '%');
}
