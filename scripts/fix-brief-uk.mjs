// fix-brief-uk: решта UA-замін (апостроф U+2019 ламає точний match) — regex-підходи.
import { readFileSync, writeFileSync } from 'node:fs';
let s = readFileSync('src/i18n/uk.json', 'utf8');
s = s.replace(/після 15-хвилинного брифу/g, 'після брифу з 5 питань');
s = s.replace(/Бриф — 15 хвилин:/g, 'Бриф — 5 швидких питань у боті (~10 хв):');
s = s.replace(/Бриф 15 хвилин —/g, 'Бриф з 5 швидких питань (~10 хв) —');
s = s.replace(/15 хвилин на бриф/g, 'Близько 10 хвилин: 5 швидких питань у боті для брифу');
writeFileSync('src/i18n/uk.json', s, 'utf8');
console.log('uk leftover:', (s.match(/15-хвилин|15 хвилин/g) || []).length);
