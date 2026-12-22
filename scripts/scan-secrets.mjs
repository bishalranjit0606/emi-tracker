import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const skipDirs = new Set(['.git', 'node_modules']);
const skipFiles = new Set(['package-lock.json']);
const patterns = [
  {
    name: 'service role mention with key-like value',
    re: /service[_-]?role[_-]?key\s*[:=]\s*['"][^'"]+/i,
  },
  { name: 'Supabase secret key', re: /sb_secret_[A-Za-z0-9_-]+/ },
  {
    name: 'private key block',
    re: /-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----/,
  },
  { name: 'GitHub token', re: /gh[pousr]_[A-Za-z0-9]{20,}/ },
  { name: 'AWS access key', re: /AKIA[0-9A-Z]{16}/ },
];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (skipDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (!skipFiles.has(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const files = await walk('.');
let found = 0;

for (const file of files) {
  let text;
  try {
    text = await readFile(file, 'utf8');
  } catch {
    continue;
  }
  for (const pattern of patterns) {
    if (pattern.re.test(text)) {
      console.error(`${pattern.name} found in ${file}`);
      found += 1;
    }
  }
}

if (found) {
  process.exitCode = 1;
} else {
  console.log(`Secret scan passed (${files.length} files).`);
}
