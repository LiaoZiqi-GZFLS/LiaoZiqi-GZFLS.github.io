import { readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import assert from 'node:assert/strict';

const origin = 'https://liaoziqi-gzfls.github.io';
const pages = new Map();
function collect(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== '_next' && entry.name !== '404')
      collect(p);
    if (entry.name === 'index.html') {
      const name = relative('out', dir).split(sep).join('/');
      pages.set(name ? '/' + name + '/' : '/', readFileSync(p, 'utf8'));
    }
  }
}
collect('out');
for (const required of ['/', '/lab/', '/en/', '/en/lab/'])
  assert(pages.has(required), required);
for (const [path, html] of pages) {
  const en = path.startsWith('/en/');
  const sibling = en ? path.slice(3) : '/en' + path;
  assert(pages.has(sibling), sibling);
  assert(html.includes('<html lang="' + (en ? 'en' : 'zh-CN') + '"'), path);
  assert(html.includes('rel="canonical" href="' + origin + path + '"'), path);
  assert(
    html.includes(
      'hrefLang="' +
        (en ? 'zh-CN' : 'en') +
        '" href="' +
        origin +
        sibling +
        '"',
    ) ||
      html.includes(
        'hreflang="' +
          (en ? 'zh-CN' : 'en') +
          '" href="' +
          origin +
          sibling +
          '"',
      ),
    sibling,
  );
  for (const [, href] of html.matchAll(/<a\b[^>]*?href="([^"]+)"/g)) {
    const target = new URL(href, origin + path);
    if (target.origin !== origin) continue;
    const dest = pages.get(target.pathname);
    assert(dest, path + ' → ' + href);
    if (target.hash) {
      const id = target.hash.slice(1);
      assert(
        dest.includes('id="' + id + '"') || dest.includes('href="#' + id + '"'),
        path + ' → ' + href,
      );
    }
  }
}
console.log('Verified', pages.size, 'localized routes');
