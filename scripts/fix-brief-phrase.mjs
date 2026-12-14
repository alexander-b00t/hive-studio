// fix-brief-phrase: уніфікація формули безплатного плану (MUST-1): «15-хв бриф» -> «5 питань ~10 хв» у en/uk.
import { readFileSync, writeFileSync } from 'node:fs';

const reps = {
  'src/i18n/en.json': [
    ['"15 minutes for the brief: the task, your niche, examples, contacts. We handle the rest."',
     '"About 10 minutes: 5 quick questions in the bot — the task, your niche, examples, contacts. We handle the rest."'],
    ['fixed right after a 15-minute brief — before any payment.',
     'fixed right after the 5-question brief — before any payment.'],
    ['final price right after a 15-minute brief.', 'final price right after the 5-question brief.'],
    ['"Brief — 15 minutes: what the page sells and who it\'s for"',
     '"Brief — 5 quick questions in the bot (~10 min): what the page sells and who it\'s for"'],
    ['"15-minute brief — the final price is fixed right there, before payment"',
     '"Brief of 5 quick questions (~10 min) — the final price is fixed right there, before payment"'],
    ['right after the 15-minute brief, before any payment', 'right after the brief, before any payment'],
  ],
  'src/i18n/uk.json': [
    ['"15 хвилин на бриф: задача, ніша, приклади, контакти. Решту робимо ми."',
     '"Близько 10 хвилин: 5 швидких питань у боті — задача, ніша, приклади, контакти. Решту робимо ми."'],
    ['одразу після 15-хвилинного брифу — до будь-якої оплати.', 'одразу після брифу з 5 питань — до будь-якої оплати.'],
    ['фінальна ціна відома після 15-хвилинного брифу.', 'фінальна ціна відома після брифу з 5 питань.'],
    ['"Бриф — 15 хвилин: що продаємо і кому"', '"Бриф — 5 швидких питань у боті (~10 хв): що продаємо і кому"'],
    ['"Бриф 15 хвилин — там само фіксуємо фінальну ціну, до оплати"',
     '"Бриф з 5 швидких питань (~10 хв) — там само фіксуємо фінальну ціну, до оплати"'],
    ['з\'являється після 15-хвилинного брифу', 'з\'являється після брифу з 5 питань'],
  ],
};

for (const [file, list] of Object.entries(reps)) {
  let s = readFileSync(file, 'utf8');
  for (const [from, to] of list) {
    if (!s.includes(from)) { console.log('MISS in', file, ':', from.slice(0, 60)); continue; }
    s = s.split(from).join(to);
  }
  writeFileSync(file, s, 'utf8');
}
console.log('leftover 15-min:', (readFileSync('src/i18n/en.json', 'utf8').match(/15-minute|15 minutes/g) || []).length,
  (readFileSync('src/i18n/uk.json', 'utf8').match(/15-хвилин|15 хвилин/g) || []).length);
