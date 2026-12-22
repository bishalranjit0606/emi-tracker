import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('placeholder page is clearly under development', async () => {
  const html = await readFile('public/index.html', 'utf8');
  assert.match(html, /under development/i);
  assert.match(html, /temporary page/i);
  assert.doesNotMatch(html, /NPR\s*[0-9]/);
  assert.match(html, /lang="en"/);
  assert.match(html, /viewport/);
});

test('local assets use relative paths', async () => {
  const html = await readFile('public/index.html', 'utf8');
  assert.match(html, /href="\.\/css\/styles\.css"/);
  assert.match(html, /src="\.\/js\/main\.js"/);
  assert.doesNotMatch(html, /(?:href|src)="\/(?!\/)/);
});

test('design tokens exist for the light money theme', async () => {
  const css = await readFile('public/css/styles.css', 'utf8');
  assert.match(css, /--cream:\s*#fff9ed/i);
  assert.match(css, /--green:\s*#267a46/i);
  assert.match(css, /prefers-reduced-motion/);
});
