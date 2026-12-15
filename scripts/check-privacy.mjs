import { readdir, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

const root = new URL('../', import.meta.url).pathname;
const targets = ['src', 'public', 'dist'];
const forbidden = [
  /andy[._-]?moiseev/i,
  /molot0v1/i,
  /grebennikov/i,
];
const searchable = new Set(['.html', '.css', '.js', '.mjs', '.ts', '.json', '.xml', '.txt', '.svg', '.md']);
const violations = [];

async function walk(path) {
  let entries;
  try { entries = await readdir(path, { withFileTypes: true }); } catch { return; }
  for (const entry of entries) {
    const full = join(path, entry.name);
    for (const pattern of forbidden) {
      if (pattern.test(entry.name)) violations.push(`filename: ${full}`);
    }
    if (entry.isDirectory()) {
      await walk(full);
      continue;
    }
    if (!searchable.has(extname(entry.name).toLowerCase())) continue;
    const text = await readFile(full, 'utf8');
    for (const pattern of forbidden) {
      if (pattern.test(text)) violations.push(`content: ${full} (${pattern})`);
    }
  }
}

for (const target of targets) await walk(join(root, target));

if (violations.length) {
  console.error('Privacy check failed:\n' + violations.join('\n'));
  process.exit(1);
}

console.log('Privacy check passed: no photographer names or known handles found.');
