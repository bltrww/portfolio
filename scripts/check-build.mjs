import { access, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const failures = [];

const htmlFiles = [];
async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await collect(path);
    else if (entry.name.endsWith('.html')) htmlFiles.push(path);
  }
}

async function exists(path) {
  try { await access(path); return true; } catch { return false; }
}

await collect(dist);

for (const htmlFile of htmlFiles) {
  const html = await readFile(htmlFile, 'utf8');
  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    const href = match[1];
    if (/^(?:https?:|mailto:|tel:|#)/.test(href)) continue;
    const clean = href.split(/[?#]/)[0];
    const relative = clean.startsWith('/') ? clean.slice(1) : clean;
    const target = clean.endsWith('/') ? join(dist, relative, 'index.html') : join(dist, relative);
    if (!(await exists(target))) failures.push(`${htmlFile}: missing ${href}`);
  }
}

const home = await readFile(join(dist, 'index.html'), 'utf8');
const cardCount = (home.match(/<article class="project-card /g) || []).length;
if (cardCount !== 9) failures.push(`Homepage contains ${cardCount} project cards instead of 9`);
if (home.includes('Booth for Yandex Ads')) failures.push('Removed Yandex Ads booth card is still present');

const caseRoot = join(dist, 'work') + '/';
const casePages = htmlFiles.filter((path) => path.startsWith(caseRoot));
if (casePages.length !== 9) failures.push(`Build contains ${casePages.length} case pages instead of 9`);

let caseAssetCount = 0;
for (const casePage of casePages) {
  const html = await readFile(casePage, 'utf8');
  if (html.includes('Original Figma asset pending')) failures.push(`${casePage}: Figma placeholder is still visible`);
  for (const match of html.matchAll(/src="(\/assets\/cases\/[^"]+\.png)"/g)) {
    caseAssetCount += 1;
    if (!(await exists(join(dist, match[1].slice(1))))) failures.push(`${casePage}: missing case asset ${match[1]}`);
  }
}
if (caseAssetCount !== 49) failures.push(`Build references ${caseAssetCount} case assets instead of 49`);

const cssFiles = [];
async function collectCss(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await collectCss(path);
    else if (entry.name.endsWith('.css')) cssFiles.push(path);
  }
}

await collectCss(dist);
const css = (await Promise.all(cssFiles.map((path) => readFile(path, 'utf8')))).join('\n');
if (!cssFiles.length) failures.push('Build contains no stylesheet');
if (/\bInter\b/i.test(css)) failures.push('Inter is still referenced in the production stylesheet');
if (!/font-family:\s*"?PP Rader"?/.test(css)) failures.push('PP Rader @font-face is missing');
if (!/font-family:\s*"?PP Neue Montreal"?/.test(css)) failures.push('PP Neue Montreal @font-face is missing');
if ((css.match(/text-indent:\s*18%/g) || []).length < 3) failures.push('Mobile paragraph indentation is missing');

for (const requiredUrl of ['https://diachenko.io/', 'https://diachenko.io/sitemap.xml']) {
  if (!(await readFile(join(dist, requiredUrl.endsWith('sitemap.xml') ? 'robots.txt' : 'index.html'), 'utf8')).includes(requiredUrl)) {
    failures.push(`Production URL is missing: ${requiredUrl}`);
  }
}

for (const fontFile of ['pp-rader-regular.otf', 'pp-neue-montreal-regular.otf']) {
  if (!(await exists(join(dist, 'fonts', fontFile)))) failures.push(`Missing production font: ${fontFile}`);
}

const caseSequence = [
  ['yandex-kids-fest', 'Tech Community inside Yandex'],
  ['tech-community', 'Auto Day'],
  ['auto-day', 'Common Cause'],
  ['common-cause', 'Event for Lawyers'],
  ['event-for-lawyers', 'Igromir'],
  ['igromir', 'Delo v Reklame'],
  ['delo-v-reklame', 'China Joy'],
  ['china-joy', 'SMM and Event Design for Web3'],
  ['nova', 'Yandex Kids Fest'],
];

for (const [slug, nextTitle] of caseSequence) {
  const html = await readFile(join(dist, 'work', slug, 'index.html'), 'utf8');
  if (!html.includes(`aria-label="Next case: ${nextTitle}"`)) failures.push(`${slug}: next-case label is incorrect`);
  if (!html.includes(`«${nextTitle}» →`)) failures.push(`${slug}: next-case line is missing`);
}

if (failures.length) {
  console.error(`Build check failed:\n${failures.join('\n')}`);
  process.exit(1);
}

console.log(`Build check passed: ${htmlFiles.length} HTML pages, 9 projects, 49 original Figma assets, fonts, mobile indents, next-case navigation, and all local links resolve.`);
