import { mkdir, rm, writeFile, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { pages, links, brand, mark } from './content.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = resolve(root, 'dist');

const nav = route => links.map(([label, href]) =>
  `<a href="${href}"${route === href ? ' aria-current="page"' : ''}>${label}</a>`
).join('');

function layout(route, page) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${page.title} | Noverlap</title>
  <meta name="description" content="${page.description}">
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" href="/mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header>
    <div class="wrap header-inner">
      <a href="/" class="brand" aria-label="Noverlap home">${brand}</a>
      <nav class="desktop-nav" aria-label="Main navigation">${nav(route)}</nav>
      <div class="header-actions">
        <a href="/login/">Log in</a>
        <a class="button small" href="/demo/">Demo</a>
      </div>
      <details class="mobile-nav">
        <summary>Menu</summary>
        <nav aria-label="Mobile navigation">${nav(route)}<a href="/login/">Log in</a><a href="/demo/">Demo</a><a href="/signup/">Get started</a></nav>
      </details>
    </div>
  </header>
  <main id="main">${page.body}</main>
  <footer class="wrap footer">
    <div>
      <a href="/" aria-label="Noverlap home">${brand}</a>
      <p>Open-source project in development. Apache 2.0.</p>
    </div>
    <nav class="footer-links" aria-label="Footer navigation">
      <a href="/security/">Trust center</a>
      <a href="/research/">Research</a>
      <a href="/signup/">Get started</a>
      <a href="https://github.com/noverlap/noverlap">GitHub</a>
    </nav>
  </footer>
</body>
</html>`;
}

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
for (const [route, page] of Object.entries(pages)) {
  const output = resolve(dist, `.${route}`, 'index.html');
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, layout(route, page));
}
await copyFile(resolve(root, 'public/styles.css'), resolve(dist, 'styles.css'));
await writeFile(resolve(dist, 'mark.svg'), mark.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
await writeFile(resolve(dist, '404.html'), layout('/404/', {
  title: 'Not found',
  description: 'Page not found.',
  body: '<section class="wrap page-intro"><h1>Page not found.</h1><p><a class="text-link" href="/">Return home</a></p></section>',
}));
console.log(`Built ${Object.keys(pages).length} pages.`);
