# COPY-ENRICH — ночное обогащение деталок (канон CLU, вставлять ДОСЛОВНО)

Дата: 2026-12-14, ночь. Дедлайн 08:00. Автор канона — CLU (max). Прога web вставляет ДОСЛОВНО, не переписывает, не выдумывает факты.
Правило: добавить ключи в ОДИНАКОВОМ составе в `src/i18n/en.json`, `uk.json`, `ru.json` (паритет). Рендер деталок считает ключи по EN-словнику — новые `faq.qN/aN` появятся автоматически. Нумерацию продолжать после существующих (у каждой деталки сейчас q1–q3).
Голос: честный, human-first, без пафоса и fake-claims. Демо-оценки помечать. Не обещать того, чего нет. Знак «−15%» и цены не менять.

Ниже 9 новых Q&A: по 2 на каждую услугу (landing-page, booking-bot, shop-bot) и по 1 на каждый пакет (start, zapis, rost). Темы — реальные возражения, НЕ дублируют существующие q1–q3.

---

## landing-page — добавить q4, q5

EN:
"page.landing-page.faq.q4": "I already have a site — can you redo just one page?",
"page.landing-page.faq.a4": "Yes. We build a standalone landing for a promo or a new service, or refresh one existing page — without touching the rest of your site. It lives at its own address and works on its own.",
"page.landing-page.faq.q5": "Will it hold up under ad traffic?",
"page.landing-page.faq.a5": "That is what it is built for: fast load on a phone, one clear offer, one action. No heavy sliders that eat seconds — ad clicks land on a page that opens instantly and asks for the request.",

UA:
"page.landing-page.faq.q4": "У мене вже є сайт — можна переробити лише одну сторінку?",
"page.landing-page.faq.a4": "Так. Робимо окремий лендінг під акцію чи нову послугу або оновлюємо одну наявну сторінку — не чіпаючи решту сайту. Вона живе на власній адресі й працює самостійно.",
"page.landing-page.faq.q5": "Чи витримає він рекламний трафік?",
"page.landing-page.faq.a5": "Саме під це він і зроблений: швидке завантаження на телефоні, одна зрозуміла пропозиція, одна дія. Без важких слайдерів, що з'їдають секунди — клік з реклами потрапляє на сторінку, яка відкривається миттєво і просить заявку.",

RU:
"page.landing-page.faq.q4": "У меня уже есть сайт — можно переделать только одну страницу?",
"page.landing-page.faq.a4": "Да. Делаем отдельный лендинг под акцию или новую услугу либо обновляем одну существующую страницу — не трогая остальной сайт. Она живёт на своём адресе и работает самостоятельно.",
"page.landing-page.faq.q5": "Выдержит ли он рекламный трафик?",
"page.landing-page.faq.a5": "Именно под это он и сделан: быстрая загрузка на телефоне, одно понятное предложение, одно действие. Без тяжёлых слайдеров, съедающих секунды — клик из рекламы попадает на страницу, которая открывается мгновенно и просит заявку.",

---

## booking-bot — добавить q4, q5

EN:
"page.booking-bot.faq.q4": "What if two clients try to book the same slot?",
"page.booking-bot.faq.a4": "The schedule is live: the moment a slot is taken it disappears for everyone else. No double bookings, no awkward calls to rearrange people — the bot simply offers the next free time.",
"page.booking-bot.faq.q5": "Can it work alongside my existing calendar?",
"page.booking-bot.faq.a5": "We agree the setup at the brief. The bot can run its own schedule or mirror the hours and pauses you already keep, so bookings stay in one place instead of two calendars that disagree.",

UA:
"page.booking-bot.faq.q4": "Що, як двоє клієнтів спробують зайняти один слот?",
"page.booking-bot.faq.a4": "Розклад живий: щойно слот зайнятий — він зникає для всіх інших. Жодних подвійних записів і незручних дзвінків, щоб пересадити людей — бот просто пропонує наступний вільний час.",
"page.booking-bot.faq.q5": "Чи може він працювати поруч із моїм календарем?",
"page.booking-bot.faq.a5": "Узгоджуємо на брифі. Бот може вести власний розклад або віддзеркалювати години й паузи, які ви вже тримаєте, щоб записи були в одному місці, а не в двох календарях, що суперечать одне одному.",

RU:
"page.booking-bot.faq.q4": "Что, если двое клиентов попробуют занять один слот?",
"page.booking-bot.faq.a4": "Расписание живое: как только слот занят — он исчезает для всех остальных. Никаких двойных записей и неловких звонков, чтобы пересадить людей — бот просто предлагает следующее свободное время.",
"page.booking-bot.faq.q5": "Может ли он работать рядом с моим календарём?",
"page.booking-bot.faq.a5": "Согласуем на брифе. Бот может вести своё расписание или отражать часы и паузы, которые вы уже держите, чтобы записи были в одном месте, а не в двух календарях, которые противоречат друг другу.",

---

## shop-bot — добавить q4, q5

EN:
"page.shop-bot.faq.q4": "Is it safe to take payments inside Telegram?",
"page.shop-bot.faq.a4": "The bot never stores card numbers. Payment goes through a provider link or an invoice you choose — the client pays on the provider's side, and the bot only sees the confirmation. Nothing sensitive sits in the chat.",
"page.shop-bot.faq.q5": "What about delivery and shipping?",
"page.shop-bot.faq.a5": "We set the rules at the brief: pickup, local delivery or a carrier, with the prices and zones you define. The client sees the options at checkout, and the order arrives to you already complete.",

UA:
"page.shop-bot.faq.q4": "Чи безпечно приймати оплату всередині Telegram?",
"page.shop-bot.faq.a4": "Бот ніколи не зберігає номери карток. Оплата йде через посилання провайдера або рахунок, який ви обираєте — клієнт платить на боці провайдера, а бот бачить лише підтвердження. Нічого чутливого не лежить у чаті.",
"page.shop-bot.faq.q5": "А як щодо доставки?",
"page.shop-bot.faq.a5": "Правила задаємо на брифі: самовивіз, локальна доставка або перевізник — з цінами й зонами, які ви визначаєте. Клієнт бачить варіанти на оформленні, а замовлення приходить до вас уже повним.",

RU:
"page.shop-bot.faq.q4": "Безопасно ли принимать оплату внутри Telegram?",
"page.shop-bot.faq.a4": "Бот никогда не хранит номера карт. Оплата идёт через ссылку провайдера или счёт, который вы выбираете — клиент платит на стороне провайдера, а бот видит только подтверждение. Ничего чувствительного не лежит в чате.",
"page.shop-bot.faq.q5": "А как насчёт доставки?",
"page.shop-bot.faq.a5": "Правила задаём на брифе: самовывоз, локальная доставка или перевозчик — с ценами и зонами, которые вы определяете. Клиент видит варианты при оформлении, а заказ приходит к вам уже полным.",

---

## start — добавить q4

EN:
"page.start.faq.q4": "What if I need more than five screens?",
"page.start.faq.a4": "Then Start is simply the entry point. We extend it into Booking or Growth, or agree a custom scope — the work already done is reused, not thrown away and rebuilt from scratch.",

UA:
"page.start.faq.q4": "А якщо мені треба більше п'яти екранів?",
"page.start.faq.a4": "Тоді Start — просто точка входу. Розширюємо його до Booking чи Growth або узгоджуємо індивідуальний обсяг — уже зроблене використовується далі, а не викидається й переробляється з нуля.",

RU:
"page.start.faq.q4": "А если мне нужно больше пяти экранов?",
"page.start.faq.a4": "Тогда Start — просто точка входа. Расширяем его до Booking или Growth либо согласуем индивидуальный объём — уже сделанное используется дальше, а не выбрасывается и не переделывается с нуля.",

---

## zapis — добавить q4

EN:
"page.zapis.faq.q4": "Do I need technical skills to run it?",
"page.zapis.faq.a4": "No. We hand everything over working and show you the few things you might touch. For the first 14 days edits are on us, so you settle in without touching code or settings you don't want to.",

UA:
"page.zapis.faq.q4": "Чи потрібні технічні навички, щоб цим керувати?",
"page.zapis.faq.a4": "Ні. Передаємо все працюючим і показуємо ті кілька речей, які ви можете чіпати. Перші 14 днів правки на нас — тож ви освоєтеся, не торкаючись коду й налаштувань, які не хочете.",

RU:
"page.zapis.faq.q4": "Нужны ли технические навыки, чтобы этим управлять?",
"page.zapis.faq.a4": "Нет. Передаём всё работающим и показываем те немногие вещи, которые вы можете трогать. Первые 14 дней правки на нас — так что вы освоитесь, не касаясь кода и настроек, которые не хотите.",

---

## rost — добавить q4

EN:
"page.rost.faq.q4": "Is a second format really necessary for my business?",
"page.rost.faq.a4": "Not always — and we say so at the brief. We add a shop bot or a landing only where it actually brings requests, not for the sake of a bigger package. If one format is enough, we tell you honestly.",

UA:
"page.rost.faq.q4": "Чи справді другий формат потрібен моєму бізнесу?",
"page.rost.faq.a4": "Не завжди — і ми кажемо це на брифі. Додаємо shop-бот чи лендінг лише там, де це реально приносить заявки, а не заради більшого пакета. Якщо досить одного формату — чесно про це скажемо.",

RU:
"page.rost.faq.q4": "Действительно ли второй формат нужен моему бизнесу?",
"page.rost.faq.a4": "Не всегда — и мы говорим это на брифе. Добавляем shop-бот или лендинг только там, где это реально приносит заявки, а не ради большего пакета. Если достаточно одного формата — честно об этом скажем.",

---

## Итого новых ключей: 9 Q&A × 3 локали = 54 ключа (27 q + 27 a).
Проверить паритет: после вставки в en/uk/ru количество `page.<slug>.faq.q*` совпадает во всех трёх. design_lint и i18n-паритет должны пройти.