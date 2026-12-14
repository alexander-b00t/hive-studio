// apply-qa-fixes: QA-REPORT.md + MARKETING-ADVICE MUST-FIX -> en.json/uk.json (site-app)
// +34% removed, live->demo, free-plan mechanics (5 questions), FAQ monthly-payment Q, UA nativeness.
import { readFileSync, writeFileSync } from 'node:fs';

const set = (d, k, v) => { if (!(k in d)) throw new Error('missing key ' + k); d[k] = v; };
const del = (d, k) => { delete d[k]; };

const en = JSON.parse(readFileSync('src/i18n/en.json', 'utf8'));
const uk = JSON.parse(readFileSync('src/i18n/uk.json', 'utf8'));

// --- marketing MUST-2: fake metric removed -> qualitative line (floaty reworked in Hero.astro)
set(en, 'hero.lift', 'While you sleep — bookings still land');
set(uk, 'hero.lift', 'Поки ви спите — запис уже є');
del(en, 'hero.lift.demo'); del(uk, 'hero.lift.demo');

// --- MUST-3: no "live" on the demo bot
set(en, 'hero.cta2', 'Try the demo bot');
set(en, 'bot.badge', 'demo bot');
set(uk, 'bot.badge', 'демо-бот');
set(en, 'demo.status', 'demo — replies instantly');
set(uk, 'demo.status', 'демо — відповідає миттєво');

// --- MUST-1: one free-plan formula (5 questions ~10 min -> mini-plan + fixed price same day)
en['hero.mechanic'] = '5 questions in the bot (~10 min) → mini-plan + fixed price the same day — nothing commits you.';
uk['hero.mechanic'] = '5 питань у боті (~10 хв) → міні-план + фіксована ціна того ж дня — ні до чого не зобов’язує.';
set(en, 'process.s1.body', '5 quick questions in the bot — about 10 minutes: the task, your niche, examples you like.');
set(uk, 'process.s1.body', '5 швидких питань у боті — близько 10 хвилин: задача, ніша, приклади, що подобається.');
set(en, 'process.s1.when', 'Day 0 · ~10 min');
set(uk, 'process.s1.when', 'День 0 · ~10 хв');
set(en, 'process.s2.body', 'We show structure and design before any development payment — plan and fixed price the same day.');
set(uk, 'process.s2.body', 'Показуємо структуру і дизайн до оплати розробки — план і фіксована ціна того ж дня.');
set(en, 'contacts.sub', 'Two ways, both land in the same hive: the bot (5 quick questions, ~10 min) or the form (if you prefer typing here). A mini-plan and one fixed price the same day — nothing commits you.');
set(uk, 'contacts.sub', 'Два шляхи, обидва ведуть у той самий вулик: бот (5 швидких питань, ~10 хв) або форма (якщо зручніше писати тут). Міні-план і одна фіксована ціна того ж дня — ні до чого не зобов’язує.');
set(en, 'prices.lead', 'It starts with 5 quick questions in the bot (~10 min) — you get a mini-plan and one fixed price the same day. Final quote depends on scope; bigger ambitions cost more, small ones stay small. −15% off your first order with HIVE15.');
set(uk, 'prices.lead', 'Починається з 5 швидких питань у боті (~10 хв) — ви отримуєте міні-план і одну фіксовану ціну того ж дня. Фінальний кошторис залежить від обсягу: більші амбіції коштують більше, маленькі залишаються маленькими. −15% на перше замовлення з HIVE15.');

// --- MUST-4: recurring-payment FAQ (no invented prices)
en['faq.q15'] = 'Is there a monthly payment after launch?';
en['faq.a15'] = 'No subscription to us. The domain and hosting live on your own accounts: a static site runs fine on a free hosting tier, and the domain is just an annual registrar fee. After the 14 days of included tweaks, any new work stays optional one-off fixes from $25 — ordered only when you want them.';
uk['faq.q15'] = 'Чи є щомісячна плата після запуску?';
uk['faq.a15'] = 'Підписки на нас немає. Домен і хостинг — на ваших власних акаунтах: статичний сайт нормально живеться на безплатному тарифі хостингу, а домен — це лише річна плата реєстратора. Після 14 днів безплатних правок усе нове — це бажані разові правки від 1 000 ₴, які ви замовляєте самі.';

const save = (f, d) => writeFileSync(f, JSON.stringify(d, null, 2) + '\n', 'utf8');
save('src/i18n/en.json', en);
save('src/i18n/uk.json', uk);

const ek = Object.keys(en), k = Object.keys(uk);
const missing = ek.filter((x) => !k.includes(x)).concat(k.filter((x) => !ek.includes(x)));
console.log('en keys:', ek.length, 'uk keys:', k.length, 'parity diff:', missing.length ? missing : 'none');
console.log('leftover 34%:', JSON.stringify(en).includes('34%') || JSON.stringify(uk).includes('34%'));
