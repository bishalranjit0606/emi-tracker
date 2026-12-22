import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('public');
const required = [
  'index.html',
  '.nojekyll',
  'css/styles.css',
  'js/main.js',
  'assets/images/wallet-friend.svg',
  'assets/brand/logo.svg',
  'assets/brand/brand-mark.svg',
  'assets/brand/logo-monochrome.svg',
  'assets/brand/favicon.svg',
  'assets/brand/favicon.ico',
  'assets/brand/favicon-16x16.png',
  'assets/brand/favicon-32x32.png',
  'assets/brand/apple-touch-icon.png',
  'assets/brand/icon-192.png',
  'assets/brand/icon-512.png',
  'assets/icons/phosphor/wallet.svg',
  'assets/fonts/manrope-400.woff2',
  'js/money.js',
  'js/preview-data.js',
  'js/charts.js',
  'js/auth.js',
  'js/api.js',
  'js/proof.js',
  'js/config.js',
  'js/viewer.js',
  'js/acceptance.js',
  'assets/vendor/chart.umd.min.js',
  'assets/vendor/LICENSE-chart.js.md',
  'assets/vendor/supabase.js',
  'assets/vendor/LICENSE-supabase.md',
  'assets/images/sample-proof.svg',
];

const textExt = new Set(['.html', '.css', '.js', '.svg', '.txt', '.json']);
const absRef = /(?:href|src|url\()\s*['"]?\/(?!\/)/i;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else {
      files.push(full);
    }
  }
  return files;
}

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

for (const rel of required) {
  try {
    await stat(path.join(root, rel));
  } catch {
    fail(`Missing required public file: ${rel}`);
  }
}

const files = await walk(root);
for (const file of files) {
  const ext = path.extname(file);
  if (!textExt.has(ext) && path.basename(file) !== '.nojekyll') {
    continue;
  }
  const text = await readFile(file, 'utf8');
  if (absRef.test(text)) {
    fail(`Absolute path found in ${path.relative(process.cwd(), file)}`);
  }
}

const html = await readFile(path.join(root, 'index.html'), 'utf8');
const refs = [...html.matchAll(/\b(?:href|src)="(\.\/[^"]+)"/g)].map(
  (match) => match[1].split('?')[0],
);
for (const ref of refs) {
  try {
    await stat(path.join(root, ref));
  } catch {
    fail(`Broken relative reference in index.html: ${ref}`);
  }
}

if (!process.exitCode) {
  console.log(`Public site check passed (${files.length} files).`);
}
