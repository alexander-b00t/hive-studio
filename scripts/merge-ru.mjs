// merge-ru: scripts/ru-part1..3.json -> src/i18n/ru.json (порядок ключів = en.json), з паритетом і clean-grep.
import { readFileSync, writeFileSync } from 'node:fs';

const en = JSON.parse(readFileSync('src/i18n/en.json', 'utf8'));
const parts = [1, 2, 3].map((i) => JSON.parse(readFileSync(`scripts/ru-part${i}.json`, 'utf8')));
const ru = Object.assign({}, ...parts);

const ek = Object.keys(en);
const missing = ek.filter((k) => !(k in ru));
const extra = Object.keys(ru).filter((k) => !(k in en));
const ordered = {};
for (const k of ek) if (k in ru) ordered[k] = ru[k];
for (const k of extra) ordered[k] = ru[k];
writeFileSync('src/i18n/ru.json', JSON.stringify(ordered, null, 2) + '\n', 'utf8');

const raw = JSON.stringify(ordered);
const bad = {
  keys: ek.length, ru_keys: Object.keys(ordered).length, missing, extra,
  cjk: /[㐀-䶿一-鿿぀-ヿ가-힯]/.test(raw),
  fake34: raw.includes('34%'),
  xPrice: /\$X|\$189/.test(raw),
  liveBot: /нажала демо-бота|перекопированные/.test(raw),
  prices: ['от $100', 'от $180', 'от $300', 'HIVE15', '14 дней', '©'].map((s) => raw.includes(s)),
};
console.log(JSON.stringify(bad, null, 1));
