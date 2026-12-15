import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, 'dist');
const site = new URL(process.env.SITE_URL || 'https://diachenko.io');

const escapeHtml = (value = '') => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

const source = await readFile(join(root, 'src/data/projects.ts'), 'utf8');
const declaration = source.indexOf('export const projects');
const arrayStart = source.indexOf('= [', declaration) + 2;
const arrayEnd = source.indexOf('\n];', arrayStart) + 2;
if (declaration < 0 || arrayStart < 0 || arrayEnd < 2) throw new Error('Could not read projects from src/data/projects.ts');
const projects = Function(`"use strict"; return (${source.slice(arrayStart, arrayEnd)});`)();

const header = () => `
  <header class="site-header">
    <a class="identity" href="/" aria-label="Kirill Diachenko — home">
      <span class="avatar" aria-hidden="true">KD</span>
      <span class="identity__title">Kirill Diachenko /<br>Digital Designer &amp; Art Director</span>
    </a>
    <nav class="socials" aria-label="Social links">
      <a href="https://www.instagram.com/kirya_bltr/" rel="me">inst</a><span aria-hidden="true">/</span>
      <a href="https://www.linkedin.com/in/kirill-dyachenko/" rel="me">linkedin</a><span aria-hidden="true">/</span>
      <a href="mailto:bltrww@gmail.com">email</a><span aria-hidden="true">/</span>
      <a href="https://t.me/kirill_dyachenko" rel="me">tg</a>
    </nav>
  </header>`;

const footer = () => `<footer class="site-footer"><span>Kirill Diachenko, ${new Date().getFullYear()}</span></footer>`;

const tags = (items, small = false) => `
  <ul class="tags${small ? ' tags--small' : ''}" aria-label="Project disciplines">
    ${items.map((tag) => `<li>${escapeHtml(tag)}</li>`).join('')}
  </ul>`;

const artwork = ({ art, title, label, ratio = '16/9', accent = 'color' }) => `
  <div class="artwork artwork--${escapeHtml(art)} artwork--${escapeHtml(accent)}" style="--ratio:${escapeHtml(ratio)}" data-parallax>
    <div class="artwork__field" aria-hidden="true">
      <span class="artwork__orb artwork__orb--one"></span>
      <span class="artwork__orb artwork__orb--two"></span>
      <span class="artwork__line"></span>
      <strong>${escapeHtml(label || title)}</strong>
    </div>
  </div>`;

const interactionScript = `
  <script>
    (() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const elements = document.querySelectorAll('[data-reveal]');
      if (reduceMotion || !('IntersectionObserver' in window)) {
        elements.forEach((element) => element.classList.add('is-visible'));
      } else {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        elements.forEach((element) => observer.observe(element));
      }
      if (reduceMotion) return;
      document.querySelectorAll('[data-parallax]').forEach((element) => {
        element.addEventListener('pointermove', (event) => {
          if (event.pointerType === 'touch') return;
          const rect = element.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          element.style.setProperty('--rx', (-y * 2.4).toFixed(2) + 'deg');
          element.style.setProperty('--ry', (x * 2.4).toFixed(2) + 'deg');
        });
        element.addEventListener('pointerleave', () => {
          element.style.setProperty('--rx', '0deg');
          element.style.setProperty('--ry', '0deg');
        });
      });
    })();
  </script>`;

const document = ({ title, description, path = '/', body, noindex = false }) => {
  const canonical = new URL(path, site).toString();
  const socialImage = new URL('/og-default.svg', site).toString();
  const person = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Kirill Diachenko',
    jobTitle: 'Digital Designer & Art Director',
    url: new URL('/', site).toString(),
    sameAs: [
      'https://www.instagram.com/kirya_bltr/',
      'https://www.linkedin.com/in/kirill-dyachenko/',
      'https://t.me/kirill_dyachenko',
    ],
  }).replaceAll('<', '\\u003c');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="theme-color" content="#efeeee">
  <meta name="color-scheme" content="light">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonts/pp-rader-regular.otf" as="font" type="font/otf" crossorigin>
  <link rel="preload" href="/fonts/pp-neue-montreal-regular.otf" as="font" type="font/otf" crossorigin>
  ${noindex ? '<meta name="robots" content="noindex,nofollow">' : ''}
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <link rel="stylesheet" href="/styles/global.css">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta property="og:image" content="${escapeHtml(socialImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${escapeHtml(socialImage)}">
  <title>${escapeHtml(title)}</title>
  <script type="application/ld+json">${person}</script>
</head>
<body>
${body}
${interactionScript}
</body>
</html>`;
};

const card = (project, index) => `
  <article class="project-card project-card--${escapeHtml(project.span)}" data-reveal style="--delay:${Math.min(index, 5) * 55}ms">
    <a href="/work/${escapeHtml(project.slug)}/" aria-label="View ${escapeHtml(project.title)}">
      <div class="project-card__visual">${artwork(project)}</div>
      <div class="project-card__caption">
        <h2>${escapeHtml(project.cardTitle)}, ${escapeHtml(project.year)}</h2>
        ${tags(project.tags, true)}
      </div>
    </a>
  </article>`;

const homeBody = `
  <main class="page-shell page-shell--home">
    ${header()}
    <section class="intro" aria-labelledby="intro-title">
      <h1 id="intro-title" class="sr-only">Kirill Diachenko — Digital Designer and Art Director</h1>
      <p>Design and art direction for products, brands, and communications. I build cohesive visual systems, helping launch new projects and strengthen existing ones.</p>
      <p>I work as an external art director, embed with teams when needed, or take on freelance projects. When required, I assemble small project teams with the right specialists.</p>
    </section>
    <section class="project-grid" aria-label="Selected projects">${projects.map(card).join('')}</section>
    ${footer()}
  </main>`;

const projectMeta = (project) => `
  <div class="project-meta">
    <dl class="project-meta__facts">
      <div><dt>Project</dt><dd>${escapeHtml(project.title)}</dd></div>
      <div><dt>Client</dt><dd>${escapeHtml(project.client)}</dd></div>
      <div><dt>Year</dt><dd>${escapeHtml(project.year)}</dd></div>
    </dl>
    ${tags(project.tags)}
  </div>`;

const caseBody = (project, next) => `
  <main class="page-shell page-shell--case">
    ${header()}
    <article class="case">
      <header class="case-hero" data-reveal>
        <div class="case-hero__visual">${artwork(project)}</div>
        ${projectMeta(project)}
      </header>
      <section class="case-copy" aria-label="Project description" data-reveal>
        ${project.summary.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
      </section>
      <section class="case-gallery" aria-label="${escapeHtml(project.title)} gallery">
        ${project.media.map((item, index) => `
          <figure data-reveal style="--delay:${Math.min(index, 3) * 55}ms">
            <img src="${escapeHtml(item.src)}" width="${Number(item.width)}" height="${Number(item.height)}" alt="${escapeHtml(item.alt)}" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async">
          </figure>`).join('')}
      </section>
      <aside class="next-project" data-reveal>
        <a class="next-project__link" href="/work/${escapeHtml(next.slug)}/" aria-label="Next case: ${escapeHtml(next.title)}">«${escapeHtml(next.title)}» →</a>
      </aside>
    </article>
    ${footer()}
  </main>`;

const errorBody = `
  <main class="page-shell page-shell--error">
    ${header()}
    <section class="error-state">
      <p>404</p>
      <h1>This page is not part of the portfolio.</h1>
      <a href="/">Back to selected projects</a>
    </section>
    ${footer()}
  </main>`;

const write = async (relativePath, contents) => {
  const output = join(dist, relativePath);
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, contents);
};

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(join(root, 'public'), dist, { recursive: true });
await write('styles/global.css', await readFile(join(root, 'src/styles/global.css'), 'utf8'));
await write('index.html', document({
  title: 'Kirill Diachenko — Digital Designer & Art Director',
  description: 'Design and art direction for products, brands, events, and communications.',
  body: homeBody,
}));

for (let index = 0; index < projects.length; index += 1) {
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  await write(`work/${project.slug}/index.html`, document({
    title: `${project.title} — Kirill Diachenko`,
    description: project.summary[0],
    path: `/work/${project.slug}/`,
    body: caseBody(project, next),
  }));
}

await write('404.html', document({
  title: 'Page not found — Kirill Diachenko',
  description: 'The requested page could not be found.',
  path: '/404.html',
  body: errorBody,
  noindex: true,
}));

const sitemapPaths = ['/', ...projects.map((project) => `/work/${project.slug}/`)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemapPaths.map((path) => `<url><loc>${escapeHtml(new URL(path, site).toString())}</loc></url>`).join('')}</urlset>`;
await write('sitemap.xml', sitemap);
await write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', site)}\n`);

console.log(`Static portfolio built: ${projects.length} cases in ${dist}`);
