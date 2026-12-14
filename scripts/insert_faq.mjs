// Ночная задача A1: вставить 9 новых Q&A ДОСЛОВНО из COPY-ENRICH.md в en/uk/ru.json
// после строки "page.<slug>.faq.a3". Читает канон прямо из MD — без ручного переноса формулировок.
import { readFileSync, writeFileSync } from 'node:fs';

const md = readFileSync('COPY-ENRICH.md', 'utf8').replace(/\r\n/g, '\n').split('\n');
const files = { EN: 'src/i18n/en.json', UA: 'src/i18n/uk.json', RU: 'src/i18n/ru.json' };
const slugs = ['landing-page', 'booking-bot', 'shop-bot', 'start', 'zapis', 'rost'];

// парсим канон: блоки "## slug — добавить ..." с подсекциями EN:/UA:/RU:, строки вида "key": "value",
const blocks = {}; // blocks[locale][slug] = [jsonLines]
let curSlug = null, curLocale = null;
for (const line of md) {
  const h = /^## (\S+) —/.exec(line);
  if (h) { curSlug = h[1]; curLocale = null; continue; }
  if (!curSlug) continue;
  const l = /^(EN|UA|RU):$/.exec(line);
  if (l) { curLocale = l[1]; continue; }
  const k = /^\s*"(page\.[\w-]+\.faq\.[qa]\d+)":/.exec(line);
  if (k && curLocale) {
    if (!blocks[curLocale]) blocks[curLocale] = {};
    (blocks[curLocale][curSlug] ||= []).push('  ' + line.trim());
  }
}

// проверка канона: slug внутри блока совпадает с заголовком
for (const loc of ['EN', 'UA', 'RU'])
  for (const s of slugs)
    for (const ln of blocks[loc]?.[s] ?? [])
      if (!ln.includes(`"page.${s}.faq.`)) throw new Error(`MISMATCH ${loc} ${s}: ${ln.slice(0, 60)}`);

const counts = {};
for (const [loc, file] of Object.entries(files)) {
  const src = readFileSync(file, 'utf8');
  const eol = src.includes('\r\n') ? '\r\n' : '\n';
  const lines = src.split(eol);
  let inserted = 0;
  for (const s of slugs) {
    const add = blocks[loc][s];
    if (!add) throw new Error(`no canon for ${loc}/${s}`);
    const anchor = lines.findIndex((l) => l.trimStart().startsWith(`"page.${s}.faq.a3":`));
    if (anchor < 0) throw new Error(`anchor a3 not found in ${file} for ${s}`);
    if (lines.some((l) => l.trimStart().startsWith(`"page.${s}.faq.q4":`))) throw new Error(`${file} already has q4 for ${s} — abort (idempotency)`);
    lines.splice(anchor + 1, 0, ...add);
    inserted += add.length;
  }
  writeFileSync(file, lines.join(eol));
  counts[loc] = inserted;
}
console.log('inserted lines per locale:', JSON.stringify(counts));

// валидность JSON + паритет faq-ключей
const keyCount = (o, re) => Object.keys(o).filter((k) => re.test(k)).length;
const data = Object.fromEntries(Object.entries(files).map(([loc, f]) => [loc, JSON.parse(readFileSync(f, 'utf8'))]));
for (const s of slugs) {
  const c = Object.entries(data).map(([loc, o]) => [loc, keyCount(o, new RegExp(`^page\\.${s}\\.faq\\.[qa]\\d+$`))]);
  const q = Object.entries(data).map(([loc, o]) => [loc, keyCount(o, new RegExp(`^page\\.${s}\\.faq\\.q\\d+$`))]);
  const ok = c.every(([, n]) => n === c[0][1]) && q.every(([, n]) => n === q[0][1]);
  console.log(`parity ${s}: ${c.map(([l, n]) => l + '=' + n).join(' ')} ${ok ? 'OK' : 'FAIL'}`);
  if (!ok) process.exitCode = 1;
}
console.log('total keys:', Object.entries(data).map(([l, o]) => l + '=' + Object.keys(o).length).join(' '),
  Object.values(data).every((o) => Object.keys(o).length === Object.keys(data.EN).length) ? 'PARITY-OK' : 'PARITY-FAIL');
