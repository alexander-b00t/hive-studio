// SEO-FIXES §A4: пост-обработка dist/sitemap-0.xml — в каждый <url> добавляем
// xhtml:link rel=alternate hreflang en/uk/ru/x-default (reciprocal). EN='/', UA='/uk/', RU='/ru/'.
// Запускается после astro build (npm run build -> astro build && node scripts/postbuild.mjs).
import { readFileSync, writeFileSync } from 'node:fs';

const SITE = 'https://alexander-b00t.github.io/hive-studio/';
const file = 'dist/sitemap-0.xml';
let xml = readFileSync(file, 'utf8');

const strip = (loc) => {
  let p = loc.slice(SITE.length).replace(/\/+$/, ''); // 'uk/services/x' | 'uk' | '' | 'services/x'
  if (p === 'uk' || p === 'ru') p = '';
  else if (p.startsWith('uk/')) p = p.slice(3);
  else if (p.startsWith('ru/')) p = p.slice(3);
  return p; // общий путь без локали ('' | 'services/landing-page' | ...)
};

// собрать карту: общий путь -> {en,uk,ru}
const urls = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const groups = new Map();
for (const u of urls) {
  const key = strip(u);
  const loc = new URL(u);
  const seg = loc.pathname.slice(new URL(SITE).pathname.length).split('/')[0];
  const lang = seg === 'uk' || seg === 'ru' ? seg : 'en';
  if (!groups.has(key)) groups.set(key, {});
  groups.get(key)[lang] = `${SITE}${lang === 'en' ? '' : lang + '/'}${key}`;
}

let added = 0;
xml = xml.replace(/<url>\s*<loc>([^<]+)<\/loc>\s*<\/url>/g, (whole, loc) => {
  const g = groups.get(strip(loc));
  if (!g || !g.en || !g.uk || !g.ru) return whole; // альтернативы только при полной тройке
  added++;
  const links =
    `<xhtml:link rel="alternate" hreflang="en" href="${g.en}"/>` +
    `<xhtml:link rel="alternate" hreflang="uk" href="${g.uk}"/>` +
    `<xhtml:link rel="alternate" hreflang="ru" href="${g.ru}"/>` +
    `<xhtml:link rel="alternate" hreflang="x-default" href="${g.en}"/>`;
  return `<url><loc>${loc}</loc>${links}</url>`;
});

writeFileSync(file, xml);
console.log(`sitemap hreflang: добавлено xhtml:link в ${added} <url>, групп: ${groups.size}`);
