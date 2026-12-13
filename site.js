/* Hive Studio — site.js (vanilla, defer). Прога scripts. Источник: design/mockup.html v5/v6.1.
   DOM-контракт (id/class) совпадает с макетом: #burger #mobileMenu .rv #caseGrid .case .fbtn
   #demoChat .qreplies[data-step] .qr .bub #demoRetry #leadForm #fName #fTg #fTask #formOk
   #langSwitch .lang-opt[data-lang] #langModal #langChooseEn #langChooseUk.
   i18n: словари i18n/en.json + i18n/uk.json встроены как JS-объекты (работает и под file://,
   где fetch локальных json CORS-blocked). Контент по умолчанию EN; выбор языка в localStorage
   hive_lang; модалка первого визита показывается только если hive_lang нет.
   Плавный скролл и scroll-margin-top:84px — в CSS макета (html{scroll-behavior:smooth}). */
(function () {
  "use strict";
  var RM = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- 0. i18n: встроенные словари (source of truth: site/i18n/*.json, синхронизированы сборкой) --- */
  var I18N = { en: {"meta.title":"Hive Studio — websites and Telegram bots that take your leads for you","meta.description":"Hive Studio builds websites and Telegram bots for small businesses. Live in 3–7 days, mockup before you pay, price known upfront. From $100.","nav.services":"Services","nav.cases":"Cases","nav.process":"Process","nav.pricing":"Pricing","nav.faq":"FAQ","nav.contacts":"Contacts","nav.cta":"Message on Telegram","nav.logo_aria":"Hive Studio — back to top","nav.menu_aria":"Main menu","nav.burger_aria":"Menu","nav.mobile_menu_aria":"Mobile menu","nav.skip":"Skip to content","hero.eyebrow":"Websites & Telegram bots for small business","hero.h1":"A website and a bot that take your leads — so you don't have to","hero.sub":"While you're still replying in the DMs, the client has already gone to a competitor. We build sites and bots that work 24/7: they capture leads, book clients and sell — even when you're busy.","hero.cta":"Message on Telegram","hero.cases":"See the cases","chip.offer":"−15% on your first order","chip.launch":"Live in 3–7 days","chip.price":"Price known upfront","chip.edits":"14 days of free edits","young.h2":"A young studio — that's your advantage","young.text":"We're a small team that takes projects personally. No assembly line, no account managers in between: you talk directly to the people doing the work. That's why our prices sit below agencies — and your project gets more attention, not less.","young.c1.title":"Lower price","young.c1.body":"No office, no bloated staff — you pay for results, not our overhead.","young.c2.title":"−15% on your first order","young.c2.body":"Try the quality risk-free. We're sure you'll come back.","young.c3.title":"Mockup before you pay","young.c3.body":"We show you the design first. You pay once you've seen and approved it.","pain.h2":"Sound familiar?","pain.sub":"The everyday situations where a small business quietly loses leads.","pain.c1.title":"Leads stuck in the DMs","pain.c1.body":"Clients write on Instagram or Telegram, you answer between tasks. Some slip through, some go to a competitor.","pain.c2.title":"No website — or one that does nothing","pain.c2.body":"A page exists, but brings no leads. Clients can't tell what you offer or what it costs.","pain.c3.title":"Everything rides on you","pain.c3.body":"Bookings, replies, reminders — all manual. No system working without you.","services.h2":"Four formats — for four different jobs","services.sub":"Prices start at $100. The final number comes after a brief — no hidden extras.","services.s1.title":"Business site","services.s1.body":"Who you are, what you offer, prices, contacts and a lead form. Fast and to the point.","services.s2.title":"Landing page","services.s2.body":"A selling page for one service or promo: offer, benefits, cases, FAQ, lead form.","services.s3.title":"Booking bot","services.s3.body":"Clients pick a service, choose a time and confirm — right in Telegram. Reminders for you and for them.","services.s4.title":"Shop bot","services.s4.body":"Catalog, cart, orders and payment inside Telegram. Sell without a website.","services.price":"from $100","cases.h2":"Cases by industry","cases.note":"These are demo concepts — we show how each format works for your niche. Real cases will appear after our first projects.","cases.badge":"demo concept","cases.filter_all":"All","cases.filter_beauty":"Beauty","cases.filter_horeca":"Food & hospitality","cases.filter_medical":"Medical","cases.filter_auto":"Auto","cases.filter_fitness":"Fitness","cases.filter_masters":"Solo pros","cases.filter_aria":"Filter cases by industry","cases.c1.title":"Barbershop — booking bot","cases.c1.body":"A client books in Telegram in 30 seconds, the barber sees the schedule.","cases.c1.res":"Demo: −70% manual bookings.","cases.c2.title":"Café — landing + menu","cases.c2.body":"Menu, promos, table reservations.","cases.c2.res":"Demo: booking requests 24/7.","cases.c3.title":"Dental clinic — site + booking","cases.c3.body":"Services, prices, appointment booking.","cases.c3.res":"Demo: fewer calls, more bookings.","cases.c4.title":"Auto repair — business site + form","cases.c4.body":"Services, prices, a repair request form.","cases.c4.res":"Demo: leads coming in overnight.","cases.c5.title":"Fitness club — membership landing","cases.c5.body":"Club cards, schedule, trial-visit sign-up.","cases.c5.res":"Demo: memberships sold online.","cases.c6.title":"Solo master — bot card","cases.c6.body":"Services, prices, booking.","cases.c6.res":"Demo: clients book without calling.","process.h2":"From brief to launch — in the open","process.sub":"Six steps — at every one you see what's happening and what it costs.","process.s1.title":"Brief","process.s1.body":"15 minutes on Telegram: the task, your niche, examples you like.","process.s2.title":"Mockup","process.s2.body":"We show structure and design before any development payment.","process.s3.title":"Approval","process.s3.body":"You review and request edits. The price is set at this stage.","process.s4.title":"Build","process.s4.body":"We code it, wire up the bot or form, and test on phone and desktop.","process.s5.title":"Launch","process.s5.body":"We publish, connect the domain and Telegram, and verify leads come through.","process.s6.title":"Support","process.s6.body":"14 days of free edits. After that — by agreement. We don't disappear.","roi.h2":"What your business gets","roi.sub":"No tech for tech's sake — just what an owner actually gains.","roi.c1.title":"Leads 24/7","roi.c1.body":"The site and bot take clients at night, on weekends, whenever you're busy.","roi.c2.title":"Less manual work","roi.c2.body":"Bookings, reminders and replies run automatically. You get back to the craft.","roi.c3.title":"No client gets lost","roi.c3.body":"Every lead is captured and reaches you. Nothing \"gets lost in the DMs\".","roi.c4.title":"Pays for itself fast","roi.c4.body":"One or two new clients a month and the site has already covered its cost.","roi.c5.title":"You look established","roi.c5.body":"A modern site and bot build trust before the first call.","roi.c6.title":"Perfect on mobile","roi.c6.body":"Most clients arrive from phones — the site and bot are flawless at 390px.","stack.h2":"What your project runs on","stack.sub":"Short and clear — the details stay with us.","stack.b1":"HTML/CSS/JS","stack.b2":"Telegram Bot API","stack.b3":"Mobile-first 390–1280","stack.b4":"Fast loading","stack.b5":"No needless dependencies","stack.b6":"Hosting & domain","stack.b7":"Lead analytics","stack.note":"We pick the tech for the job — you don't need to dig into it.","reviews.h2":"Reviews & how we work","reviews.note":"Real reviews will appear after our first projects. For now — the way we work.","reviews.badge":"demo example","reviews.offer.title":"−15% on your first order","reviews.offer.body":"Try us in action — we're sure you'll come back. After that, most clients keep working with us on an ongoing basis.","reviews.q1":"\"Fast turnaround, and we saw the mockup before paying. Leads came in during the first week.\"","reviews.q1_by":"barbershop","reviews.q2":"\"The booking bot took a pile of manual work off my hands. Clients book on their own.\"","reviews.q2_by":"solo master","reviews.q3":"\"What I liked: the price was clear from the start. No surprises.\"","reviews.q3_by":"café","about.h2":"Hive Studio — a small team with a grown-up process","about.text":"We build websites and Telegram bots for small businesses. A small team means direct communication, fast decisions and attention to every project. No assembly line: the people doing your project are the people running it.","about.r1":"Design","about.r2":"Development","about.r3":"QA / testing","about.r4":"Support","risk.h2":"What we guarantee — and how we stay after launch","risk.sub":"Minimal risk for you at every stage.","risk.i1.title":"Mockup before you pay","risk.i1.body":"You see the result before paying for development.","risk.i2.title":"Payment in stages","risk.i2.body":"Never all upfront: mockup approved → development → launch.","risk.i3.title":"14 days of free edits","risk.i3.body":"After launch we fix and polish at no extra cost.","risk.i4.title":"Price known upfront","risk.i4.body":"Final cost after the brief, no hidden extras.","risk.i5.title":"Support after launch","risk.i5.body":"Reply within 4 hours. We don't vanish after go-live.","risk.i6.title":"Simple to start","risk.i6.body":"One step: message us on Telegram. We reply with a plan and a price.","risk.cta":"Message on Telegram →","prices.h2":"Pricing — clear, final after the brief","prices.sub":"Starting at $100. Final cost depends on scope and is known before we start. No hidden extras.","prices.p1.title":"Business site","prices.p1.body":"Who you are, services, prices, contacts, lead form.","prices.p2.title":"Landing page","prices.p2.body":"A selling page: offer, benefits, cases, FAQ, lead form.","prices.p2.badge":"Popular","prices.p3.title":"Booking bot","prices.p3.body":"Client booking in Telegram, reminders, schedule.","prices.p4.title":"Shop bot","prices.p4.body":"Catalog, cart, orders and payment in Telegram.","prices.from":"from $100","prices.note":"Prices are indicative — the final quote comes after the brief. Payment in stages.","faq.q1":"How long does a launch take?","faq.a1":"Usually 3–7 days for a business site or landing, 4–7 for a booking bot, up to 10 for a shop bot. We keep this pace because the mockup is approved before development starts.","faq.q2":"How much does it cost?","faq.a2":"From $100. The final number comes after a brief and is known before we start — no hidden extras.","faq.q3":"Can I see the design before paying?","faq.a3":"Yes. The mockup comes before any development payment — you pay once you've seen and approved it.","faq.q4":"What do you need from me?","faq.a4":"15 minutes for the brief: the task, your niche, examples, contacts. We handle the rest.","faq.q5":"Does it work on a phone?","faq.a5":"Yes — the site and bot are flawless on mobile (390px), tablet and desktop (1280px).","faq.q6":"Will my site be unique?","faq.a6":"Yes. Every project is built for your niche and goal — not copy-pasted from a template.","faq.q7":"What happens after launch?","faq.a7":"14 days of free edits, then support by agreement. We reply within 4 hours.","faq.q8":"How do I pay?","faq.a8":"In stages: mockup approved → development → launch. Details on Telegram.","faq.sub":"Short answers to what clients ask most.","faq.cta":"Still have a question? Message on Telegram","contacts.h2":"Tell us the task — we'll reply with a plan and a price","contacts.sub":"Message us on Telegram or leave a request below. We reply within a day, propose a plan and name the price before we start.","contacts.tg":"Message on Telegram → @hive_studio","contacts.note":"Studio: @hive_studio · Booking demo bot: @hive_demo_bot","contacts.label_studio":"Studio:","contacts.label_demobot":"Booking demo bot:","form.name.label":"Name","form.name.placeholder":"What should we call you?","form.telegram.label":"Telegram","form.telegram.placeholder":"@username or phone","form.task.label":"About the task","form.task.placeholder":"e.g. business site for a barbershop + booking bot","form.submit":"Send request","form.alt":"or","form.success":"Thanks! Your request is in — we'll reply on Telegram within a day.","form.err.name":"Please add your name.","form.err.telegram":"Enter a valid @username (5–32 letters, digits, underscores) or a phone number (7–15 digits).","demo.name":"Booking bot · Barbershop","demo.status":"online · @hive_demo_bot","demo.aria":"Interactive demo of a barbershop Telegram booking bot","demo.hint":"pick a service — the demo continues","demo.composer":"Message…","demo.greet":"Hi! This is a booking demo for a barbershop. Which service would you like?","demo.svc1":"Men's haircut","demo.svc2":"Beard trim","demo.svc3":"Haircut + beard","demo.time":"Great. Pick a time that works:","demo.slot1":"Today 16:00","demo.slot2":"Tomorrow 11:00","demo.slot3":"Tomorrow 18:30","demo.booked":"Booked: {svc} at {time}.","demo.reminder":"The client and the barber both get a reminder. That's how the bot works 24/7 — without you.","demo.retry":"Replay the demo","demo.cap":"This is how the bot books a client while you work.","footer.slogan":"Hive Studio — websites and bots that take your leads for you.","footer.services":"Services","footer.p1":"Business site","footer.p2":"Landing page","footer.p3":"Booking bot","footer.p4":"Shop bot","footer.nav":"Navigation","footer.n1":"Cases","footer.n2":"Process","footer.n3":"Pricing","footer.n4":"FAQ","footer.contacts":"Contacts","footer.tg":"Telegram @hive_studio","footer.bot":"demo bot @hive_demo_bot","footer.copy":"© 2026 Hive Studio. Built with care for small businesses.","footer.demo_note":"Cases and reviews on this page are demo concepts. Real ones will appear after our first projects."}, uk: {"meta.title":"Hive Studio — сайти та Telegram-боти, які приймають заявки замість вас","meta.description":"Hive Studio — сайти й Telegram-боти для малого бізнесу. Запуск 3–7 днів, макет до оплати, ціна відома до старту. від 4 000 ₴.","nav.services":"Послуги","nav.cases":"Кейси","nav.process":"Процес","nav.pricing":"Ціни","nav.faq":"FAQ","nav.contacts":"Контакти","nav.cta":"Написати в Telegram","nav.logo_aria":"Hive Studio — на початок","nav.menu_aria":"Головне меню","nav.burger_aria":"Меню","nav.mobile_menu_aria":"Мобільне меню","nav.skip":"До основного вмісту","hero.eyebrow":"Сайти та Telegram-боти для малого бізнесу","hero.h1":"Сайт і бот, які приймають заявки замість вас","hero.sub":"Поки ви відповідаєте в директі — клієнт уже пішов до конкурента. Ми робимо сайт і бот, які працюють 24/7: приймають заявки, записують клієнтів і продають, навіть коли ви зайняті.","hero.cta":"Написати в Telegram","hero.cases":"Дивитися кейси","chip.offer":"−15% на перше замовлення","chip.launch":"Запуск 3–7 днів","chip.price":"Ціна відома до старту","chip.edits":"14 днів правок безкоштовно","young.h2":"Молода студія — і це ваша вигода","young.text":"Ми невелика команда, яка бере проєкти особисто. Без конвеєра і менеджерів-посередників: ви спілкуєтеся напряму з тими, хто робить. Тому ціна нижча за агентства, а уваги до вашого проєкту — більше.","young.c1.title":"Нижча ціна","young.c1.body":"Ми без офісу і роздутого штату — ви платите за результат, а не за наші витрати.","young.c2.title":"−15% на перше замовлення","young.c2.body":"Знижка на перший проєкт: спробуйте якість без ризику. Впевнені — ви повернетесь.","young.c3.title":"Макет до оплати розробки","young.c3.body":"Спершу показуємо, як виглядатиме сайт. Оплата — коли ви побачили й погодили.","pain.h2":"Впізнаєте себе?","pain.sub":"Знайомі ситуації, у яких бізнес щодня втрачає заявки.","pain.c1.title":"Заявки в директі","pain.c1.body":"Клієнти пишуть в Instagram/Telegram, а ви відповідаєте між справами. Частина губиться, частина йде до конкурента.","pain.c2.title":"Немає сайту або він «для галочки»","pain.c2.body":"Сторінка є, але не приносить заявок. Клієнт не розуміє, що ви пропонуєте і скільки це коштує.","pain.c3.title":"Все тримається на вас","pain.c3.body":"Запис, відповіді, нагадування — вручну. Немає системи, яка працює без вас.","services.h2":"Чотири формати — під різну задачу","services.sub":"Ціна «від 4 000 ₴» — фінальна вартість після брифу, без прихованих доплат.","services.s1.title":"Сайт-візитка","services.s1.body":"Хто ви, що пропонуєте, ціни, контакти й заявка. Швидко і по делу.","services.s2.title":"Лендинг","services.s2.body":"Продаюча сторінка під одну послугу/акцію: оффер, вигоди, кейси, FAQ, заявка.","services.s3.title":"Бот запису","services.s3.body":"Клієнт обирає послугу, час і підтверджує запис у Telegram. Нагадування вам і клієнту.","services.s4.title":"Бот-магазин","services.s4.body":"Каталог, кошик, замовлення й оплата в Telegram. Продажі без сайту.","services.price":"від 4 000 ₴","cases.h2":"Кейси за нішами","cases.note":"Це демо-концепти форматів — показуємо, як це працює для вашої ніші. Реальні кейси з’являться після перших проєктів.","cases.badge":"демо-концепт","cases.filter_all":"Усі","cases.filter_beauty":"Beauty","cases.filter_horeca":"HoReCa","cases.filter_medical":"Медицина","cases.filter_auto":"Авто","cases.filter_fitness":"Фітнес","cases.filter_masters":"Майстри","cases.filter_aria":"Фільтр кейсів за нішею","cases.c1.title":"Барбершоп — бот запису","cases.c1.body":"Клієнт записується в Telegram за 30 секунд, майстер бачить розклад.","cases.c1.res":"Демо: −70% ручних записів","cases.c2.title":"Кафе — лендинг + меню","cases.c2.body":"Меню, акції, бронювання столика.","cases.c2.res":"Демо: заявки на бронювання 24/7","cases.c3.title":"Стоматологія — сайт + запис","cases.c3.body":"Послуги, ціни, запис на прийом.","cases.c3.res":"Демо: менше дзвінків, більше записів","cases.c4.title":"Автосервіс — сайт-візитка + заявка","cases.c4.body":"Послуги, ціни, заявка на ремонт.","cases.c4.res":"Демо: заявки з телефона вночі","cases.c5.title":"Фітнес — лендинг абонементів","cases.c5.body":"Клубні карти, розклад, заявка на пробне.","cases.c5.res":"Демо: продаж абонементів онлайн","cases.c6.title":"Приватний майстер — бот-візитка","cases.c6.body":"Послуги, ціни, запис.","cases.c6.res":"Демо: клієнт записується без дзвінка","process.h2":"Від брифу до запуску — прозоро","process.sub":"Шість кроків, на кожному ви бачите, що відбувається і скільки це коштує.","process.s1.title":"Бриф","process.s1.body":"15 хвилин у Telegram: задача, ніша, приклади, що подобається.","process.s2.title":"Макет","process.s2.body":"Показуємо структуру і дизайн до оплати розробки.","process.s3.title":"Погодження","process.s3.body":"Ви дивитеся, вносите правки. Ціна відома на цьому етапі.","process.s4.title":"Розробка","process.s4.body":"Верстаємо, підключаємо бота/форму, тестуємо на телефоні й desktop.","process.s5.title":"Запуск","process.s5.body":"Публікуємо, підключаємо домен і Telegram. Перевіряємо заявки.","process.s6.title":"Підтримка","process.s6.body":"14 днів правок безкоштовно. Далі — за домовленістю, не зникаємо.","roi.h2":"Що це дає вашому бізнесу","roi.sub":"Не технології заради технологій — конкретні вигоди власника.","roi.c1.title":"Заявки 24/7","roi.c1.body":"Сайт і бот приймають клієнтів вночі, у вихідні й коли ви зайняті.","roi.c2.title":"Менше ручної роботи","roi.c2.body":"Запис, нагадування й відповіді — автоматично. Ви займаєтеся справою.","roi.c3.title":"Клієнт не губиться","roi.c3.body":"Кожна заявка фіксується і доходить до вас. Ніхто не «загубився в директі».","roi.c4.title":"Окупається швидко","roi.c4.body":"Один-два нові клієнти на місяць — і сайт уже відбився.","roi.c5.title":"Виглядаєте надійно","roi.c5.body":"Сучасний сайт і бот = довіра ще до першого дзвінка.","roi.c6.title":"Працює на телефоні","roi.c6.body":"Більшість клієнтів приходять з мобільного — сайт і бот ідеальні на телефоні.","stack.h2":"На чому стоїть ваш проєкт","stack.sub":"Коротко і зрозуміло — деталі не потрібні, ми беремо їх на себе.","stack.b1":"HTML/CSS/JS","stack.b2":"Telegram Bot API","stack.b3":"Адаптив 390–1280","stack.b4":"Швидке завантаження","stack.b5":"Без зайвих залежностей","stack.b6":"Хостинг і домен","stack.b7":"Аналітика заявок","stack.note":"Технології підбираємо під задачу — вам не потрібно в цьому розбиратися.","reviews.h2":"Відгуки та формат роботи","reviews.note":"Реальні відгуки з’являться після перших проєктів. Поки — формат, у якому ми працюємо.","reviews.badge":"демо-приклад","reviews.offer.title":"−15% на перше замовлення","reviews.offer.body":"Спробуйте нас у справі — впевнені, ви повернетесь. Далі співпрацюємо на постійній основі.","reviews.q1":"«Зробили швидко, показали макет до оплати. Заявки пішли в перший тиждень.»","reviews.q1_by":"барбершоп","reviews.q2":"«Бот запису зняв з мене купу ручної роботи. Клієнти записуються самі.»","reviews.q2_by":"майстер","reviews.q3":"«Сподобалось, що ціна була відома одразу, без сюрпризів.»","reviews.q3_by":"кафе","about.h2":"Hive Studio — компактна команда зі зрілим процесом","about.text":"Ми робимо сайти й Telegram-боти для малого бізнесу. Невелика команда = пряма комунікація, швидкі рішення і увага до кожного проєкту. Без конвеєра: ваш проєкт ведуть ті, хто його робить.","about.r1":"Дизайн","about.r2":"Розробка","about.r3":"QA/тестування","about.r4":"Підтримка","risk.h2":"Що гарантуємо і як тримаємо після запуску","risk.sub":"Мінімальний ризик для вас на кожному етапі.","risk.i1.title":"Макет до оплати розробки","risk.i1.body":"Бачите результат до того, як платите за розробку.","risk.i2.title":"Оплата по етапах","risk.i2.body":"Не все наперед: погодили макет → розробка → запуск.","risk.i3.title":"14 днів правок безкоштовно","risk.i3.body":"Після запуску виправляємо й доопрацьовуємо без доплат.","risk.i4.title":"Ціна відома до старту","risk.i4.body":"Фінальна вартість після брифу, без прихованих доплат.","risk.i5.title":"Підтримка після запуску","risk.i5.body":"Реакція до 4 годин. Не зникаємо після старту.","risk.i6.title":"Просто почати","risk.i6.body":"Один крок: написати в Telegram. Відповімо з планом і ціною.","risk.cta":"Написати в Telegram →","prices.h2":"Ціни — прозоро, фінал після брифу","prices.sub":"Стартова ціна «від 4 000 ₴». Фінальна вартість залежить від обсягу і відома до старту. Без прихованих доплат.","prices.p1.title":"Візитка","prices.p1.body":"Хто ви, послуги, ціни, контакти, заявка.","prices.p2.title":"Лендинг","prices.p2.body":"Продаюча сторінка: оффер, вигоди, кейси, FAQ, заявка.","prices.p2.badge":"Популярний","prices.p3.title":"Бот запису","prices.p3.body":"Запис клієнтів у Telegram, нагадування, розклад.","prices.p4.title":"Бот-магазин","prices.p4.body":"Каталог, кошик, замовлення, оплата в Telegram.","prices.from":"від 4 000 ₴","prices.note":"Ціни орієнтовні — фінальна вартість після брифу. Оплата по етапах.","faq.q1":"Скільки часу займає запуск?","faq.a1":"Зазвичай 3–7 днів для візитки/лендинга, 4–7 для бота запису, до 10 для магазину. Темп тримаємо, бо макет погоджуємо до розробки.","faq.q2":"Скільки це коштує?","faq.a2":"Стартова ціна «від 4 000 ₴». Фінальна — після брифу, відома до старту. Без прихованих доплат.","faq.q3":"Чи можна побачити макет до оплати?","faq.a3":"Так. Показуємо макет до оплати розробки. Оплата — коли ви побачили й погодили.","faq.q4":"Що потрібно від мене?","faq.a4":"15 хвилин на бриф: задача, ніша, приклади, контакти. Решту робимо ми.","faq.q5":"Чи працює на телефоні?","faq.a5":"Так, сайт і бот ідеальні на мобільному (390px), планшеті й desktop (1280px).","faq.q6":"Чи буде мій сайт унікальним?","faq.a6":"Так. Кожен проєкт робимо під нішу і задачу, не шаблон під копірку.","faq.q7":"Що після запуску?","faq.a7":"14 днів правок безкоштовно, далі підтримка за домовленістю. Реакція до 4 годин.","faq.q8":"Як оплатити?","faq.a8":"По етапах: погодили макет → розробка → запуск. Деталі в Telegram.","faq.sub":"Коротко про те, що питають найчастіше.","faq.cta":"Ще є питання? Написати в Telegram","contacts.h2":"Розкажіть про задачу — відповімо з планом і ціною","contacts.sub":"Напишіть у Telegram або залиште заявку. Відповімо протягом дня, запропонуємо план і назвемо ціну до старту.","contacts.tg":"Написати в Telegram → @hive_studio","contacts.note":"Студія: @hive_studio · Демо-бот запису: @hive_demo_bot","contacts.label_studio":"Студія:","contacts.label_demobot":"Демо-бот запису:","form.name.label":"Ім’я","form.name.placeholder":"Як до вас звертатися","form.telegram.label":"Telegram","form.telegram.placeholder":"@нік або телефон","form.task.label":"Коротко про задачу","form.task.placeholder":"Напр.: сайт-візитка для барбершопу + бот запису","form.submit":"Надіслати заявку","form.alt":"або","form.success":"Дякуємо! Заявку прийнято — відповімо в Telegram протягом дня.","form.err.name":"Будь ласка, вкажіть ім’я.","form.err.telegram":"Вкажіть коректний @нік (5–32 літери, цифри, підкреслення) або телефон (7–15 цифр).","demo.name":"Бот запису · Барбершоп","demo.status":"онлайн · @hive_demo_bot","demo.aria":"Інтерактивне демо Telegram-бота запису барбершопу","demo.hint":"оберіть послугу — демо триватиме","demo.composer":"Повідомлення…","demo.greet":"Вітаю! Це демо запису в барбершоп. Яку послугу оберете?","demo.svc1":"Чоловіча стрижка","demo.svc2":"Борода","demo.svc3":"Стрижка + борода","demo.time":"Чудово. Оберіть зручний час:","demo.slot1":"Сьогодні 16:00","demo.slot2":"Завтра 11:00","demo.slot3":"Завтра 18:30","demo.booked":"Записано: {svc} на {time}.","demo.reminder":"Клієнт і майстер отримають нагадування. Так бот працює 24/7 — без вас.","demo.retry":"Повторити демо","demo.cap":"Так бот записує клієнта, поки ви працюєте","footer.slogan":"Hive Studio — сайти й боти, які приймають заявки замість вас.","footer.services":"Послуги","footer.p1":"Візитка","footer.p2":"Лендинг","footer.p3":"Бот запису","footer.p4":"Бот-магазин","footer.nav":"Навігація","footer.n1":"Кейси","footer.n2":"Процес","footer.n3":"Ціни","footer.n4":"FAQ","footer.contacts":"Контакти","footer.tg":"Telegram @hive_studio","footer.bot":"демо-бот @hive_demo_bot","footer.copy":"© 2026 Hive Studio. Зроблено з увагою до малого бізнесу.","footer.demo_note":"Кейси та відгуки на цій сторінці — демо-концепти. Реальні з’являться після перших проєктів."} };
  var LANG = "en";
  var LS_KEY = "hive_lang";

  function t(key, vars) {
    var s = I18N[LANG] && I18N[LANG][key];
    if (s == null) s = I18N.en[key];
    if (s == null) return key;
    if (vars) for (var k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function lsGet() {
    try { return window.localStorage.getItem(LS_KEY); } catch (e) { return null; }
  }
  function lsSet(v) {
    try { window.localStorage.setItem(LS_KEY, v); } catch (e) { /* приватный режим/права file:// */ }
  }

  function applyLang(lang, save) {
    LANG = (lang === "uk") ? "uk" : "en";
    var dict = I18N[LANG];
    var i, el, key, nodes;
    nodes = document.querySelectorAll("[data-i18n]");
    for (i = 0; i < nodes.length; i++) {
      el = nodes[i]; key = el.getAttribute("data-i18n");
      if (dict[key] != null) el.textContent = dict[key];
    }
    nodes = document.querySelectorAll("[data-i18n-placeholder]");
    for (i = 0; i < nodes.length; i++) {
      el = nodes[i]; key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] != null) el.placeholder = dict[key];
    }
    nodes = document.querySelectorAll("[data-i18n-aria]");
    for (i = 0; i < nodes.length; i++) {
      el = nodes[i]; key = el.getAttribute("data-i18n-aria");
      if (dict[key] != null) el.setAttribute("aria-label", dict[key]);
    }
    var md = document.querySelector('meta[name="description"]');
    if (md && dict["meta.description"]) md.setAttribute("content", dict["meta.description"]);
    document.documentElement.lang = LANG;
    var opts = document.querySelectorAll("#langSwitch .lang-opt");
    for (i = 0; i < opts.length; i++) {
      opts[i].setAttribute("aria-pressed", opts[i].getAttribute("data-lang") === LANG ? "true" : "false");
    }
    /* динамические сообщения формы: уже показанные ошибки — на новый язык */
    nodes = document.querySelectorAll("[data-err-key]");
    for (i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute("data-err-key"));
    /* динамические сообщения демо-бота: перезапуск сценария на новом языке */
    if (chat && q1 && q2) startDemo();
    if (save !== false) lsSet(LANG);
  }

  /* --- 0b. переключатель EN|UA в шапке --- */
  var langSwitch = document.getElementById("langSwitch");
  if (langSwitch) {
    langSwitch.addEventListener("click", function (e) {
      var b = e.target.closest(".lang-opt[data-lang]");
      if (b) applyLang(b.getAttribute("data-lang"));
    });
  }

  /* --- 0c. модалка первого визита: показ если нет hive_lang; выбор/ESC; focus-trap --- */
  var modal = document.getElementById("langModal");
  var lastFocus = null;
  function openModal() {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.removeAttribute("hidden");
    var first = document.getElementById("langChooseEn");
    if (first) first.focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.setAttribute("hidden", "");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    else if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }
  function modalOpen() { return modal && !modal.hasAttribute("hidden"); }
  var chEn = document.getElementById("langChooseEn");
  var chUk = document.getElementById("langChooseUk");
  if (chEn) chEn.addEventListener("click", function () { applyLang("en"); closeModal(); });
  if (chUk) chUk.addEventListener("click", function () { applyLang("uk"); closeModal(); });
  document.addEventListener("keydown", function (e) {
    if (!modalOpen()) return;
    if (e.key === "Escape") { e.preventDefault(); applyLang("en"); closeModal(); return; }
    if (e.key === "Tab") {
      /* focus-trap: цикл Tab по кнопкам диалога */
      var f = modal.querySelectorAll("button");
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!modal.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
  });

  /* --- 1. бургер (<768): toggle, клик по ссылке, ESC --- */
  var burger = document.getElementById("burger");
  var mm = document.getElementById("mobileMenu");
  function closeMenu() { if (mm) { mm.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } }
  if (burger && mm) {
    burger.addEventListener("click", function () {
      var open = mm.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mm.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
  }

  /* --- 2. scroll-reveal: IntersectionObserver + резерв 1400ms (headless/фон) --- */
  var rvs = document.querySelectorAll(".rv");
  function finalize(el) { el.style.transition = "none"; el.style.opacity = "1"; el.style.transform = "none"; el.classList.add("in"); }
  if (RM) {
    rvs.forEach(function (el) { el.classList.add("in"); });
  } else if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    rvs.forEach(function (el) { io.observe(el); });
  }
  setTimeout(function () {
    rvs.forEach(function (el) {
      el.classList.add("in");
      /* фоновая/замороженная вкладка: transition не проигрывается — фиксируем финальное состояние */
      if (document.hidden) finalize(el);
    });
  }, 1400);

  /* --- 3. фільтр кейсів (Авто=1 / Усі=6 как в макете) --- */
  var fbtns = document.querySelectorAll(".fbtn");
  var cases = document.querySelectorAll("#caseGrid .case");
  fbtns.forEach(function (b) {
    b.addEventListener("click", function () {
      fbtns.forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      var f = b.getAttribute("data-filter");
      cases.forEach(function (c) {
        c.classList.toggle("card-hidden", f !== "all" && c.getAttribute("data-cat") !== f);
      });
    });
  });

  /* --- 4. інтерактивне демо бота запису (wow у hero, 6 бульбашок) ---
     Рядки — тільки зі словаря поточної мови (demo.*), не хардкод.
     Привітання = .bub--intro: hint (.chat-hint) ховається лише з появою .bub-you. */
  var chat = document.getElementById("demoChat");
  var retry = document.getElementById("demoRetry");
  var q1 = chat ? chat.querySelector('.qreplies[data-step="1"]') : null;
  var q2 = chat ? chat.querySelector('.qreplies[data-step="2"]') : null;
  var timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, RM ? 0 : ms)); }
  function revealLater(d) {
    setTimeout(function () {
      d.classList.add("show");
      if (document.hidden) { d.style.transition = "none"; d.style.opacity = "1"; d.style.transform = "none"; }
    }, 40);
  }
  function bub(kind, html, extra) {
    var d = document.createElement("div");
    d.className = "bub " + (kind === "you" ? "bub-you" : "bub-bot") + (extra ? " " + extra : "");
    d.innerHTML = html;
    chat.appendChild(d);
    revealLater(d);
    chat.scrollTop = chat.scrollHeight;
    return d;
  }
  function showQ(q) {
    if (!q) return;
    chat.appendChild(q);
    q.hidden = false;
    revealLater(q);
    chat.scrollTop = chat.scrollHeight;
  }
  function hideQ(q) { if (q) { q.classList.remove("show"); q.hidden = true; } }
  var choiceSvc = "", choiceTime = "";
  function onPick(e) {
    var b = e.target.closest(".qr"); if (!b) return;
    if (!q1.hidden) {
      choiceSvc = b.textContent;
      hideQ(q1);
      bub("you", esc(choiceSvc));
      later(function () {
        bub("bot", esc(t("demo.time")));
        later(function () { showQ(q2); }, 500);
      }, 550);
    } else if (!q2.hidden) {
      choiceTime = b.textContent;
      hideQ(q2);
      bub("you", esc(choiceTime));
      later(function () {
        bub("bot", t("demo.booked", { svc: "<b>" + esc(choiceSvc) + "</b>", time: "<b>" + esc(choiceTime) + "</b>" }));
        later(function () {
          bub("bot", esc(t("demo.reminder")));
        }, 600);
      }, 550);
    }
  }
  if (chat) chat.addEventListener("click", onPick);
  function startDemo() {
    timers.forEach(clearTimeout); timers = [];
    choiceSvc = ""; choiceTime = "";
    chat.querySelectorAll(".bub").forEach(function (b) { b.remove(); });
    hideQ(q1); hideQ(q2);
    later(function () {
      bub("bot", esc(t("demo.greet")), "bub--intro");
      later(function () { showQ(q1); }, 500);
    }, 500);
  }
  if (chat && q1 && q2) {
    retry.addEventListener("click", startDemo);
  }

  /* --- 5. форма заявки: валідація + demo-success (без бекенду в MVP) ---
     Правила: ім'я обов'язкове; контакт = telegram @нік 5–32 [A-Za-z0-9_] (@ опційно)
     АБО телефон 7–15 цифр; «Коротко про задачу» — необов'язкове (як у макеті).
     Повідомлення помилок — зі словаря (form.err.*), inline-стиль (CSS-файл не чіпаємо). */
  var form = document.getElementById("leadForm");
  var ok = document.getElementById("formOk");
  var TG_RE = /^@?[A-Za-z0-9_]{5,32}$/;
  function mark(el, bad) {
    el.setAttribute("aria-invalid", bad ? "true" : "false");
    el.style.borderColor = bad ? "#E5484D" : "";
    if (bad) el.focus();
  }
  function hideErr(el) {
    var p = form.querySelector('[data-err-for="' + el.id + '"]');
    if (p) p.remove();
  }
  function showErr(el, key) {
    hideErr(el);
    var p = document.createElement("p");
    p.className = "form-err";
    p.setAttribute("role", "alert");
    p.setAttribute("data-err-for", el.id);
    p.setAttribute("data-err-key", key);
    p.style.cssText = "color:#E5484D;font-size:12.5px;font-weight:600;margin:6px 0 0";
    p.textContent = t(key);
    el.insertAdjacentElement("afterend", p);
  }
  if (form && ok) {
    var fName = document.getElementById("fName");
    var fTg = document.getElementById("fTg");
    [fName, fTg].forEach(function (el) { el.addEventListener("input", function () { mark(el, false); hideErr(el); }); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      ok.classList.remove("show");
      if (!fName.value.trim()) { mark(fName, true); showErr(fName, "form.err.name"); return; }
      mark(fName, false); hideErr(fName);
      var v = fTg.value.trim();
      var digits = v.replace(/\D/g, "");
      /* телефон: тільки цифри/+/-/пробіли/дужки, всередині 7–15 цифр */
      var contactOk = TG_RE.test(v) || (/^[+\d][\d\s()-]*$/.test(v) && digits.length >= 7 && digits.length <= 15);
      if (!contactOk) { mark(fTg, true); showErr(fTg, "form.err.telegram"); return; }
      mark(fTg, false); hideErr(fTg);
      /* HOOK(backend): замість demo-success — надсилати на ендпоінт:
         fetch(ENDPOINT, { method: "POST", headers: {"Content-Type":"application/json"},
           body: JSON.stringify({ name: fName.value.trim(), contact: v,
                                  task: document.getElementById("fTask").value.trim(),
                                  source: "web:lead", ts: Date.now() }) })
         .then(r => r.ok ? showOk() : fail()); */
      ok.classList.add("show");
      form.reset();
    });
  }

  /* --- 6. boot: збережений язык || модалка першого візиту (EN за замовчуванням) --- */
  var saved = lsGet();
  if (saved === "uk" || saved === "en") {
    applyLang(saved, false);
  } else {
    applyLang("en", false);
    openModal();
  }
})();
