// WEB-REBUILD §B: generalist-нейтрализация hero-demo + версії UA-title rost + нові ключі
// (hero.miniprice, mob.*). Точечные замены в JSON как в тексте (порядок ключей сохраняем),
// потом валидация parse. Барбер-строки demo.* = 0.
import { readFileSync, writeFileSync } from 'node:fs';

const files = {
  en: 'src/i18n/en.json',
  uk: 'src/i18n/uk.json',
  ru: 'src/i18n/ru.json',
};

// замены по ключам (значение-как-в-файле -> новое). null = удалить не надо, только set.
const edits = {
  en: {
    'form.task.placeholder': 'Your niche and task (what to sell, who the clients are)',
    'demo.aria': 'Interactive demo of a Telegram booking bot — from the client side',
    'demo.greet': 'Hi! This is a booking demo — tap a quick reply to start:',
    'demo.svc1': 'Ask about prices',
    'demo.svc2': 'Book a time',
    'demo.svc3': 'See the price list',
    'demo.time': "Here's the price list — pick a service and a time that suits you 👇",
    'demo.booked': 'Booked ✔ {time}. A reminder will arrive 2h before.',
    'demo.reminder': 'The reminder goes to you and the client both. That is how the bot works 24/7 — without you.',
  },
  uk: {
    'form.task.placeholder': 'Ваша ніша й задача (що продаєте, хто клієнти)',
    'demo.aria': 'Інтерактивне демо Telegram-бота запису — з боку клієнта',
    'demo.greet': 'Вітаю! Це демо запису — оберіть швидку відповідь, щоб почати:',
    'demo.svc1': 'Питати про ціни',
    'demo.svc2': 'Обрати час',
    'demo.svc3': 'Переглянути прайс',
    'demo.time': 'Ось прайс — оберіть послугу й зручний час 👇',
    'demo.booked': 'Запис ✔ {time}. Нагадання надійде за 2 год до візиту.',
    'demo.reminder': 'Нагадання приходить і вам, і клієнту. Саме так бот працює 24/7 — без вас.',
    'page.rost.seo.title': 'Пакет «Зростання»: сайт, бот, аналітика від 12 000 ₴ | Hive Studio',
  },
  ru: {
    'form.task.placeholder': 'Ваша ниша и задача (что продаёте, кто клиенты)',
    'demo.aria': 'Интерактивное демо Telegram-бота записи — со стороны клиента',
    'demo.greet': 'Привет! Это демо записи — выберите быстрый ответ, чтобы начать:',
    'demo.svc1': 'Спросить о ценах',
    'demo.svc2': 'Выбрать время',
    'demo.svc3': 'Посмотреть прайс',
    'demo.time': 'Вот прайс — выберите услугу и удобное время 👇',
    'demo.booked': 'Запись ✔ {time}. Напоминание придёт за 2 ч до визита.',
    'demo.reminder': 'Напоминание приходит и вам, и клиенту. Именно так бот работает 24/7 — без вас.',
  },
};

// новые ключи: вставляем перед закрывающей скобкой блока demo.cap (после "demo.cap")
const additions = {
  en: {
    'hero.miniprice': 'Website + booking bot — from $100',
    'mob.a': 'from $100 · live in 3–7 days',
    'mob.b': 'free plan, no commitment',
    'mob.cta': 'Get your free plan',
  },
  uk: {
    'hero.miniprice': 'Сайт + бот запису — від $100',
    'mob.a': 'від $100 · запуск 3–7 днів',
    "mob.b": "безкоштовний план, ні до чого не зобов'язує",
    'mob.cta': 'Безкоштовний план',
  },
  ru: {
    'hero.miniprice': 'Сайт + бот записи — от $100',
    'mob.a': 'от $100 · запуск 3–7 дней',
    'mob.b': 'бесплатный план, ни к чему не обязывает',
    'mob.cta': 'Бесплатный план',
  },
};

const esc = (s) => JSON.stringify(s).slice(1, -1);

for (const [lang, path] of Object.entries(files)) {
  let src = readFileSync(path, 'utf8');
  // 1) замены существующих ключей
  for (const [key, val] of Object.entries(edits[lang])) {
    const re = new RegExp('("' + key.replace(/\./g, '\\.') + '":\\s*)"[^"]*"', 'm');
    if (!re.test(src)) { console.error(`MISS key ${lang}:${key}`); process.exit(1); }
    src = src.replace(re, '$1"' + esc(val) + '"');
  }
  // 2) новые ключи — сразу после "demo.cap"
  const anchor = /("demo\.cap":\s*"[^"]*",\n)/.exec(src);
  if (!anchor) { console.error(`MISS anchor ${lang}`); process.exit(1); }
  const block = Object.entries(additions[lang]).map(([k, v]) => `  "${k}": "${esc(v)}",`).join('\n') + '\n';
  src = src.replace(anchor[1], anchor[1] + block);
  const parsed = JSON.parse(src);
  writeFileSync(path, src);
  console.log(`${lang}: OK, ${Object.keys(parsed).length} keys`);
}
// перекрёстная проверка: барбер-слов в demo.* нет
for (const [lang, path] of Object.entries(files)) {
  const d = JSON.parse(readFileSync(path, 'utf8'));
  const bad = Object.keys(d).filter((k) => k.startsWith('demo.') && /barber|стрижк|борода|beard|haircut/i.test(d[k]));
  console.log(`${lang}: demo.* barber-остатки = ${bad.length}`);
}
