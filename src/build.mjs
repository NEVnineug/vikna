// Static site generator: node src/build.mjs  →  docs/
import { mkdirSync, rmSync, writeFileSync, cpSync, readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ctx } from './lib/html.mjs';
import { page } from './lib/layout.mjs';
import { SITE } from './lib/data.mjs';

const SRC = dirname(fileURLToPath(import.meta.url));
const OUT = join(SRC, '..', 'docs');

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(SRC, 'assets'), join(OUT, 'assets'), { recursive: true, filter: (p) => !p.endsWith('manifest.json') });

const files = readdirSync(join(SRC, 'pages')).filter((f) => f.endsWith('.mjs')).sort();
const pages = [];
for (const f of files) {
  const mod = await import(pathToFileURL(join(SRC, 'pages', f)).href);
  const list = Array.isArray(mod.default) ? mod.default : [mod.default];
  pages.push(...list);
}

const sitemap = [];
for (const p of pages) {
  const depth = p.path ? p.path.split('/').filter(Boolean).length : 0;
  ctx.root = p.root || (depth ? '../'.repeat(depth) : './');
  const html = p.raw ? p.raw() : page({ ...p, body: p.body() });
  const dir = join(OUT, p.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, p.file || 'index.html'), html);
  if (!p.noindex && !p.raw && !p.file) sitemap.push(p.path);
}

writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((p) => `  <url><loc>${SITE.url}/${p.replace(/\/$/, '')}</loc></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
writeFileSync(join(OUT, '.nojekyll'), '');
console.log(`Built ${pages.length} pages → docs/`);
