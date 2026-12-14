# Міста React island (пише прога scripts)

Scaffold містить статичний fallback-HTML тих самих секцій — острови монтувати ПОВЕРХ/на
зазначені корені, DOM-хуки id/class збережені 1:1 з site/index.html та site.js.

| Island (src/components/*.jsx) | Куда монтувати | Гіпотеза | Props |
|---|---|---|---|
| DemoBot.jsx | Hero.astro, кореневий `<div id="demoBotRoot">` (супер `.phone` + `.phone-cap`) | `client:visible` | `lang: 'en' \| 'uk'` |
| LeadForm.jsx | Contacts.astro, кореневий `<div id="leadFormRoot">` (супер `<form id="leadForm">`) | `client:visible` | `lang` |
| LangSwitch.jsx | Nav.astro, `<div class="lang-pill" id="langSwitch">` (зараз — статичні посилання `/` та `/uk/`) | `client:load` | `lang` |

Правила підключення (зараз закоментовані в кожному компоненті, щоб build не падав без *.jsx):

    import DemoBot from './DemoBot.jsx';   // у frontmatter Hero.astro
    <DemoBot client:visible lang={lang} /> // на місце/всередину static fallback

- Рядки — через `t(key, lang)` з `src/i18n/index.ts` (усі 230 ключів уже є; валюта в словниках:
  EN `from $100`, UA `від 4 000 ₴`). Ключі демо-бота: `demo.*`, форми: `form.*`, перемикача: `nav.*`.
- backend-хук LeadForm: POST JSON `{name, telegram, task}`; успіх — показ `.form-ok#formOk`.
- LangSwitch: SEO-перемикання = посилання на `/` і `/uk/`; JS — лише localStorage `hive_lang`
  + модалка першого візиту (LangModal — наступний круг).
- react-best-practices: lazy-init useState, derived state без effects, passive listeners,
  без boolean-prop разрастания.
- Після появи *.jsx: розкоментувати імпорти+теги в Nav/Hero/Contacts.astro і прибрати fallback,
  якщо остров його перекриває.
