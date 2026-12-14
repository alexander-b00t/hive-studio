# OVERNIGHT-FIXES — бриф проге web (ТОЧЕЧНЫЕ правки, НЕ переписывать)

Ночь 2026-12-14, дедлайн 08:00. Заказчик Lex. Контроллер CLU.
Билд уже чистый и премиальный (21 страница, QA PASS, design_lint PASS). Задача — ОБГАТИТЬ, не переделать.
ЖЁСТКО: править точечно по этому брифу. НЕ рефакторить, НЕ менять структуру/дизайн-токены/цены/−15%. НЕ трогать hero.l1/l2/l3 (уже выверены). НЕ деплой, НЕ запускать leadbot. Секреты не трогать.

Рабочий каталог: C:/Users/DELL/Documents/Hive/workspace/projects/hive-studio/site-app
Механизм сборки: `npm run build` (Astro). Линт: `python C:/Users/DELL/Documents/Hive/bin/design_lint.py dist --phase all`.
Превью: localhost:4173/hive-studio/ (уже поднят; после rebuild dist обновляется, сервер отдаёт новый dist).

## ЗАДАЧА A1 — обогащение контента (COPY-ENRICH.md)
Открой `COPY-ENRICH.md` (канон CLU). Вставь 9 новых Q&A ДОСЛОВНО в `src/i18n/en.json`, `uk.json`, `ru.json`:
- landing-page: faq.q4/a4, faq.q5/a5
- booking-bot: faq.q4/a4, faq.q5/a5
- shop-bot: faq.q4/a4, faq.q5/a5
- start: faq.q4/a4
- zapis: faq.q4/a4
- rost: faq.q4/a4
Ключи разместить рядом с существующими faq.q3/a3 соответствующего slug (в том же порядке EN/UA/RU). Значения — ТОЧНО из COPY-ENRICH.md, без правок формулировок.
Паритет: после вставки число `page.<slug>.faq.q*` одинаково в en/uk/ru. Рендер деталок (DetailPage.astro) считает ключи по EN — новые Q&A появятся сами, разметку НЕ менять.

## ЗАДАЧА A2 — SEO: FAQPage JSON-LD на деталках
Сейчас `src/lib/seo.ts` detailBlocks = [organization, serviceLd, breadcrumbs] — без FAQPage, хотя на деталках есть видимый FAQ-аккордеон. Добавить:
1. Новую функцию `detailFaqPage(lang, slug)` по образцу существующей `faqPage(lang)` (строки 44–57), но источник ключей — `page.<slug>.faq.qN/aN`:
   - N считать по EN-словнику: `Object.keys(en).filter(k => k.startsWith('page.'+slug+'.faq.q')).length` (как в DetailPage.astro).
   - mainEntity: для каждого n → `{ '@type':'Question', name: t('page.'+slug+'.faq.q'+n, lang), acceptedAnswer: { '@type':'Answer', text: t('page.'+slug+'.faq.a'+n, lang) } }`.
   - вернуть `{ '@type':'FAQPage', '@id': loc(lang, detailPath(slug)) + '#faq', mainEntity }`.
2. В `detailBlocks` добавить `detailFaqPage(lang, slug)` в массив (после breadcrumbs).
Итог: все 6 деталок × 3 локали получают FAQPage из видимого FAQ (rich-result eligibility). JSON-LD должен быть валидным (проверить парсинг).

## ЗАДАЧА A3 — лёгкая дизайн-полировка (ТОЛЬКО безопасное, аддитивное)
НЕ менять структуру/токены/палитру/шрифты. Только микро-полировка, если улучшает и не нарушает design-standards:
- Плавное раскрытие FAQ `<details>` (transition на .a / max-height), с `@media (prefers-reduced-motion: reduce)` — без анимации.
- Консистентный hover/focus-visible на related-card и svc-card (лёгкий lift + neon-edge), если ещё не единообразно.
- НЕ добавлять новые фоновые паттерны (hex-grid ЗАПРЕЩЁН стандартом), НЕ менять неон-акцент (только CTA), НЕ трогать hero.
Если не уверен, что улучшение безопасно — ОСТАВЬ КАК ЕСТЬ. Приоритет A1/A2 (гарантированная ценность), A3 — по остаточному принципу.

## ПРИЁМКА (обязательно перед отчётом)
1. `npm run build` — 21 страница, без ошибок.
2. i18n-паритет: число ключей en/uk/ru совпадает (скрипт паритета в проекте, либо grep-подсчёт).
3. `python C:/Users/DELL/Documents/Hive/bin/design_lint.py dist --phase all` → FAIL=0.
4. JSON-LD деталок: в dist/services/*/index.html и dist/packages/*/index.html есть `"@type":"FAQPage"` с mainEntity (grep).
5. Короткий probe (puppeteer-core + локальный Edge, fresh page): RU/UK/EN деталка рендерит новые FAQ (q4/q5 видимы), консоль 0 ошибок. Образец: qa-shots/clu_probe.mjs.
Отчёт: что вставлено (ключи), FAQPage добавлен, lint/build статус, скриншот деталки с новыми FAQ. В топик web. НЕ деплой.