import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('design preview is labeled and uses sample data language', async () => {
  const html = await readFile('public/index.html', 'utf8');
  assert.match(html, /design preview/i);
  assert.match(html, /sample data/i);
  assert.match(html, /access keyword/i);
  assert.match(html, /lang="en"/);
  assert.match(html, /viewport/);
  assert.doesNotMatch(html, /[\u{1F300}-\u{1FAFF}]/u);
});

test('local assets use relative paths', async () => {
  const html = await readFile('public/index.html', 'utf8');
  assert.match(html, /href="\.\/css\/styles\.css/);
  assert.match(html, /src="\.\/js\/main\.js/);
  assert.doesNotMatch(html, /(?:href|src)="\/(?!\/)/);
});

test('premium design tokens and reduced motion exist', async () => {
  const css = await readFile('public/css/styles.css', 'utf8');
  assert.match(css, /--bg:\s*#f7f8f4/i);
  assert.match(css, /--brand:\s*#123d2d/i);
  assert.match(css, /Manrope/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /tabular-nums/);
});

test('composite form controls use one visual boundary', async () => {
  const html = await readFile('public/index.html', 'utf8');
  const css = await readFile('public/css/styles.css', 'utf8');
  assert.match(html, /class="input-shell"/);
  assert.match(html, /id="keyword-error"/);
  assert.match(html, /aria-describedby="keyword-error"/);
  assert.match(css, /\.input-shell:focus-within/);
  assert.match(css, /\.input-shell > input:focus-visible/);
  assert.match(css, /outline:\s*none/);
});

test('proof review, acceptance, and persistent session markup exist', async () => {
  const html = await readFile('public/index.html', 'utf8');
  const auth = await readFile('public/js/auth.js', 'utf8');
  const main = await readFile('public/js/main.js', 'utf8');
  assert.match(html, /id="boot-view"/);
  assert.match(html, /id="proof-viewer"/);
  assert.match(html, /Confirm receipt/);
  assert.match(html, /I confirm that I received this payment/);
  assert.match(html, /Awaiting acceptance/);
  assert.match(html, /id="open-preview"[^>]*hidden/);
  assert.match(html, /id="error-retry"/);
  assert.match(html, /id="review-accept"[^>]*disabled/);
  assert.match(html, /href="#login-title"/);
  assert.match(main, /previewAllowed/);
  assert.match(auth, /persistSession:\s*true/);
  assert.match(auth, /autoRefreshToken:\s*true/);
  assert.match(auth, /viewerEmail/);
});

test('keyword login emails match the role assignment script', async () => {
  const config = await readFile('public/js/config.js', 'utf8');
  const roles = await readFile('supabase/assign_roles.sql', 'utf8');
  assert.match(config, /adminEmail:\s*'admin@gmail\.com'/);
  assert.match(config, /viewerEmail:\s*'bibek@gmail\.com'/);
  assert.match(roles, /email = 'admin@gmail\.com'/);
  assert.match(roles, /email = 'bibek@gmail\.com'/);
});

test('custom brand logo and favicon declarations exist', async () => {
  const html = await readFile('public/index.html', 'utf8');
  assert.match(html, /assets\/brand\/logo\.svg/);
  assert.match(html, /assets\/brand\/favicon\.svg/);
  assert.match(html, /favicon-32x32\.png/);
  assert.match(html, /favicon-16x16\.png/);
  assert.match(html, /apple-touch-icon\.png/);
  assert.match(html, /favicon\.ico/);
  assert.doesNotMatch(html, /assets\/icons\/mark\.svg/);
  assert.doesNotMatch(html, /(?:href|src)="\/assets\/brand/);
});

test('chart canvases and local Chart.js file are present', async () => {
  const html = await readFile('public/index.html', 'utf8');
  const chart = await readFile('public/assets/vendor/chart.umd.min.js', 'utf8');
  assert.match(html, /id="donut-chart"/);
  assert.match(html, /id="journey-chart"/);
  assert.match(html, /Repaid/);
  assert.match(chart, /Chart\.js v4\.6\.3/);
  assert.doesNotMatch(html, /chart\.js@/);
});
