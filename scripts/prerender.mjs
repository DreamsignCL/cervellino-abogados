// Pre-renderizado de las páginas del sitio.
//
// Se ejecuta después de `vite build` (ver "build" en package.json). Abre cada ruta
// en un Chrome automático y guarda el HTML ya armado, para que buscadores, redes
// sociales y motores de IA lean el contenido sin ejecutar JavaScript.
//
// Resultado en dist/:
//   index.html      → página de inicio pre-renderizada
//   <ruta>.html     → cada página pre-renderizada (ej. contacto.html)
//   app.html        → la app React sin contenido; el servidor la usa para rutas desconocidas
//
// Las rutas se leen de src/RoutesMap.jsx (las comentadas se ignoran).
// React sigue funcionando igual en el navegador: al cargar, vuelve a dibujar la página.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';
import puppeteer from 'puppeteer';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

// Rutas que no se pre-renderizan: /redirect solo redirige a WhatsApp.
const EXCLUDE = new Set(['/redirect']);

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function getRoutes() {
  const source = await readFile(path.join(ROOT, 'src/RoutesMap.jsx'), 'utf8');
  const routes = [];
  for (const line of source.split(/\r?\n/)) {
    const code = line.trim();
    if (code.startsWith('{/*') || code.startsWith('//')) continue; // ruta comentada
    const match = code.match(/<Route\s+path="([^"]+)"/);
    if (match && !EXCLUDE.has(match[1])) routes.push(match[1]);
  }
  return routes;
}

function outputFile(route) {
  return route === '/' ? 'index.html' : `${route.replace(/^\//, '')}.html`;
}

async function main() {
  const template = await readFile(path.join(DIST, 'index.html'), 'utf8');
  if (!template.includes('<div id="root"></div>')) {
    throw new Error('dist/index.html no tiene <div id="root"></div>: ¿se ejecutó vite build antes?');
  }

  // Copia de la app sin contenido, para rutas que no existen.
  await writeFile(path.join(DIST, 'app.html'), template);

  const routes = await getRoutes();
  const server = await preview({ root: ROOT, logLevel: 'warn', preview: { port: 4173, open: false } });
  const baseUrl = server.resolvedUrls.local[0].replace(/\/$/, '');

  const browser = await puppeteer.launch({
    headless: true,
    args: process.platform === 'linux' ? ['--no-sandbox'] : [],
  });

  const pages = [];
  const problems = []; // detienen el build
  const warnings = []; // se informan, pero no detienen el build

  try {
    for (const route of routes) {
      const page = await browser.newPage();
      await page.setViewport({ width: 1280, height: 900 });

      // Solo se cargan archivos del propio sitio: se bloquean Google Tag Manager,
      // Google Ads, Meta Pixel, etc., para que no queden copiados en el HTML
      // ni registren visitas falsas.
      await page.setRequestInterception(true);
      page.on('request', (request) => {
        const url = request.url();
        if (url.startsWith(baseUrl) || url.startsWith('data:')) request.continue();
        else request.abort();
      });

      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));

      await page.goto(baseUrl + route, { waitUntil: 'networkidle0', timeout: 60000 });
      await page.waitForSelector('#root main', { timeout: 15000 });

      const data = await page.evaluate(() => ({
        root: document.getElementById('root').innerHTML,
        title: document.title,
        lang: document.documentElement.getAttribute('lang') || 'es',
        head: [...document.head.querySelectorAll('[data-react-helmet]')]
          .filter((el) => el.tagName !== 'TITLE')
          .map((el) => el.outerHTML),
        h1: document.querySelectorAll('#root h1').length,
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '',
      }));
      await page.close();

      if (errors.length) problems.push(`${route}: errores de JavaScript → ${errors.join(' | ')}`);
      if (!data.h1) problems.push(`${route}: la página no tiene H1`);
      if (!data.title) problems.push(`${route}: la página no tiene title`);
      if (route !== '/' && !data.canonical.endsWith(route)) {
        warnings.push(`${route}: no tiene entrada propia en src/seo/pages.js (usa el title y la URL canónica del inicio)`);
      }

      const html = template
        .replace(/<html lang="[^"]*">/, () => `<html lang="${data.lang}">`)
        .replace('</head>', () => `    <title>${escapeHtml(data.title)}</title>\n    ${data.head.join('\n    ')}\n  </head>`)
        .replace('<div id="root"></div>', () => `<div id="root">${data.root}</div>`);

      pages.push({ route, file: outputFile(route), html, title: data.title });
    }
  } finally {
    await browser.close();
    await new Promise((resolve) => server.httpServer.close(resolve));
  }

  if (problems.length) {
    console.error('\nPre-renderizado detenido por problemas:\n- ' + problems.join('\n- '));
    process.exit(1);
  }

  // Se escribe al final, para no reemplazar dist/index.html mientras se navega.
  for (const { file, html } of pages) {
    const target = path.join(DIST, file);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html);
  }

  console.log(`\nPre-renderizadas ${pages.length} páginas:`);
  for (const { route, file, title } of pages) console.log(`  ${route.padEnd(45)} → dist/${file}  (${title})`);
  if (warnings.length) console.warn('\nAvisos:\n- ' + warnings.join('\n- '));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
