// Сборка статики Mini App для Telegram Serverless:
// минификация JS/CSS, контентные хэши в app/, автогенерация precache и версии SW.
import fs from 'node:fs/promises';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { transform } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const hash = (data, len = 8) => crypto.createHash('sha256').update(data).digest('hex').slice(0, len);
const kb = (n) => `${(n / 1024).toFixed(1)} КБ`;

async function copyDir(from, to) {
  await fs.cp(path.join(root, from), path.join(dist, to), { recursive: true });
}

async function main() {
  await fs.rm(dist, { recursive: true, force: true });
  await fs.mkdir(path.join(dist, 'app'), { recursive: true });
  await copyDir('assets', 'assets');
  await copyDir('fonts', 'fonts');
  await fs.copyFile(path.join(root, 'manifest.webmanifest'), path.join(dist, 'manifest.webmanifest'));

  let html = await fs.readFile(path.join(root, 'index.html'), 'utf8');
  const appFiles = [];
  const rows = [];

  // JS: каждый подключаемый скрипт минифицируется и получает контентный хэш.
  const scriptRe = /<script src="([^"]+)"><\/script>/g;
  const scripts = [...html.matchAll(scriptRe)].map((m) => m[1]);
  for (const src of scripts) {
    if (/^https?:/.test(src)) continue;
    const code = await fs.readFile(path.join(root, src), 'utf8');
    const out = await transform(code, { loader: 'js', minify: true, target: 'es2020', legalComments: 'none', charset: 'utf8' });
    const base = path.basename(src).replace(/\.js$/, '');
    const name = `app/${base}.${hash(out.code)}.js`;
    await fs.writeFile(path.join(dist, name), out.code);
    html = html.replace(`<script src="${src}"></script>`, `<script src="${name}"></script>`);
    appFiles.push(name);
    rows.push([name, out.code]);
  }

  // styles.css: без внешних url(), поэтому безопасно кладём в app/.
  let css = await fs.readFile(path.join(root, 'styles.css'), 'utf8');
  const cssOut = await transform(css, { loader: 'css', minify: true, target: 'es2020', legalComments: 'none', charset: 'utf8' });
  const cssName = `app/styles.${hash(cssOut.code)}.css`;
  await fs.writeFile(path.join(dist, cssName), cssOut.code);
  html = html.replace('<link rel="stylesheet" href="styles.css">', `<link rel="stylesheet" href="${cssName}">`);
  appFiles.push(cssName);
  rows.push([cssName, cssOut.code]);

  await fs.writeFile(path.join(dist, 'index.html'), html);

  // Список офлайн-ядра: оболочка, шрифты и базовые визуальные ассеты.
  // Карточки/Pinterest/splash кэшируются лениво при первом обращении.
  const fontFiles = (await fs.readdir(path.join(root, 'fonts')))
    .filter((f) => f.endsWith('.woff2')).sort().map((f) => `./fonts/${f}`);
  const coreAssets = [
    './assets/favicon.svg',
    './assets/icon-180.png',
    './assets/icon-192.png',
    './assets/icon-512.png',
    './assets/icon-maskable-512.png',
    './assets/cover.webp',
    './assets/av-averin.webp',
    './assets/case-1.webp',
    './assets/case-2.webp',
    './assets/case-3.webp',
    './assets/case-4.webp',
    './assets/case-5.webp',
  ];
  const precache = [
    './',
    './index.html',
    './manifest.webmanifest',
    './fonts/fonts.css',
    ...appFiles.map((f) => `./${f}`),
    ...fontFiles,
    ...coreAssets,
  ];
  const cacheName = `grafin-tidy-${hash(appFiles.slice().sort().join('|') + html, 10)}`;
  let sw = await fs.readFile(path.join(root, 'sw.js'), 'utf8');
  sw = sw.replace(/const CACHE = '[^']*';/, `const CACHE = '${cacheName}';`);
  sw = sw.replace(/const ASSETS = \[[\s\S]*?\];/, `const ASSETS = ${JSON.stringify(precache, null, 2)};`);
  await fs.writeFile(path.join(dist, 'sw.js'), sw);

  let rawTotal = 0;
  let gzTotal = 0;
  console.log(`\nSW ${cacheName} · precache ${precache.length} файлов`);
  for (const [name, code] of rows) {
    const gz = gzipSync(Buffer.from(code)).length;
    rawTotal += Buffer.byteLength(code);
    gzTotal += gz;
    console.log(`  ${name.padEnd(34)} ${kb(Buffer.byteLength(code)).padStart(9)}  gzip ${kb(gz).padStart(8)}`);
  }
  console.log(`  Итого app/: ${kb(rawTotal)} · gzip ${kb(gzTotal)}\n`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
