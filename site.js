/* KISS ROOM — production logic. Extracted from design/mockup-modern.html (approved canon): i18n UA/EN, bento-catalog, cart drawer + KISS10, demo checkout, 3D (fabric + viewer OrbitControls), reviews, toast, mobile-nav, scroll-reveal. */
/* ============================================================
   KISS ROOM · Direction H — i18n, bento-catalog, cart, 3D
   ============================================================ */
let lang = 'uk';
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (REDUCED) document.body.classList.add('no-motion');

const I18N = {
  uk: {
    code:'UAH \u20B4',
    logo_sub:'Магазин одягу · UA',
    nav_catalog:'Каталог', nav_material:'Якість', nav_product3d:'3D-огляд', nav_care:'Догляд', nav_reviews:'Відгуки',
    m_lang:'Мова',
    cart:'Кошик',
    hero_over:'Жіночий одяг · крій і посадка',
    hero_h:'Розкіш щодня. <em>Обери своє.</em>',
    hero_lede:'Сукні, сорочки, штани, спідниці, верхній одяг і комплекти. Все починається з крою й закінчується посадкою — річ має сісти на тебе, а не навпаки.',
    hero_cta:'До каталогу', hero_cta2:'Розмірна сітка',
    hero_f1:'Мультикатегорії: сукні — верхній одяг', hero_f2:'3D-огляд із реального фото', hero_f3:'Доставка по Україні 1–2 дні',
    cat_over:'Каталог', cat_h:'Одяг на щодень і на вихід',
    cat_side:'Фільтруй за категорією, обирай розмір, крути 3D-огляд із реального фото. Товари й ціни — демо-макет (1750–6900 ₴).',
    cat_search:'Пошук…',
    cats:{all:'Усі',dress:'Сукні',tops:'Топи',shirts:'Сорочки',pants:'Штани',skirts:'Спідниці',outer:'Верхній одяг',sets:'Комплекти'},
    sort_def:'За замовчуванням', sort_cheap:'Ціна: дешевше', sort_exp:'Ціна: дорожче', sort_new:'Спочатку нові',
    empty:'Нічого не знайшлося. Спробуйте іншу категорію або слово — або скиньте фільтр до «Усі».',
    add:'До кошика', added:'Додано', view3d:'дивитись у 3D', hit:'hit',
    card3d:'3D-огляд', card4:'4 кути · реальне фото', card_save:'−10% з кодом KISS10',
    t_shirt:'сорочка', one:'універсальний',
    tile1_n:'Крій', tile1_p:'Модельні шви й лекала: силует тримає форму без натяжки.',
    tile2_n:'Тканини', tile2_p:'Бавовна, віскоза, трикотаж, лен — склад кожної речі вказаний на бірці.',
    tile3_n:'3D', tile3_p:'Оглядай виріб із реального фото з чотирьох кутів до замовлення.',
    mat_over:'Якість і тканини', mat_h:'Крій, посадка, тканина',
    mat_p:'Тканину обираємо під призначення речі: бавовна і віскоза — для легких суконь, трикотаж — для облягаючих силуетів, лен — як один із матеріалів асортименту. Далі все вирішують лекала та шви. У макеті характеристики демонстраційні.',
    mat_f1t:'Лекала й шви', mat_f1p:'Модельні шви по талії й боків формують силует, а не борються з посадкою.',
    mat_f2t:'Посадка', mat_f2p:'Кожну модель перевіряємо на примірках; розмірну сітку дивись на картці товару.',
    mat_f3t:'Тканини', mat_f3p:'Діапазон: бавовна, віскоза, трикотаж, лен. Точний склад — на бірці виробу.',
    v3_over:'3D-огляд', v3_h:'Повірні, перш ніж приміряєш',
    v3_side:'Демо механіки 3D-з-фото: чотири кути реального знімка — перед, бок, зад, бок-ззаду. Крути мишею, обери кут кнопками.',
    v3_hint:'Тягніть, щоб обертати · скроль — масштаб', v3_add:'До кошика',
    v3_demo:'Демо-макет: огляд зібрано з реального фото товару; GLB-модель — у наступній ітерації пайплайну.',
    v3_static:'3D недоступний у цьому браузері — показуємо реальне фото товару.',
    v3_a1:'Перед', v3_a2:'Бок', v3_a3:'Зад', v3_a4:'Бок-ззаду',
    v3_nophoto:'Фото-3D цього товару ще не згенеровано — показано заглушку силуету (демо механіки).',
    mat_l:'Тканина', fit_l:'Посадка',
    care_over:'Догляд', care_h:'Як річ живе довго', care_side:'Чотири загальні правила догляду — точні умови завжди на бірці виробу.',
    care1_h:'Прання за біркою', care1_p:'Більшість речей — делікатний режим 30°C із м\u02BCяким засобом без відбілювача. Делікатні тканини — ручне прання, сушіння горизонтально.',
    care2_h:'Прасування', care2_p:'Температура — за складом на бірці; через тканину або відпарювачем, без тиску на фурнітуру.',
    care3_h:'Зберігання', care3_p:'Трикотаж — складеним, сукні та сорочки — на м\u02BCяких плічках, подалі від прямих сонячних променів.',
    care4_h:'Чого краще уникати', care4_p:'Сушарки на гарячому режимі, хлорних відбілювачів, парфуму прямо на тканину.',
    rev_over:'Відгуки', rev_h:'Що кажуть ті, хто вже носить',
    rev_side:'Демонстраційні відгуки для макета — у продакшн підтягуються реальні оцінки.',
    rev1_q:'Сукня «Нуар» — як на фото: талія на місці, блискавка по спині не задирається. Матова тканина, не блищить.', rev1_w:'сукня «Нуар»',
    rev2_q:'Штани «Дюна» ношу другий місяць щодня: стрілка ціла, колір не сів. Пакування — як подарунок.', rev2_w:'штани «Дюна»',
    rev3_q:'Перед покупкою покрутили комплект у 3D-оглядачі з фото — і не помилилися з розміром.', rev3_w:'комплект «Амбра»',
    promo_over:'Промо', promo_h:'−10% на перше замовлення з кодом <em>KISS10</em>',
    promo_p:'Демо-умова: діє на весь каталог до кінця місяця. Введіть код у кошику або скопіюйте зараз — і улюблена річ стане трохи ближчою.',
    promo_copy:'скопіювати', promo_label:'Промокод', promo_ph:'Ваш код', promo_apply:'Застосувати',
    promo_ok:'Код активовано: −10% у кошику.', promo_bad:'Такого коду немає. Спробуйте KISS10.',
    promo_copied:'Код KISS10 скопійовано.',
    foot_about:'Інтернет-магазин жіночого одягу: крій, посадка, чесна якість. Менше речей — краще зшитих.',
    foot_shop:'Каталог', f_cat1:'Сукні', f_cat2:'Топи', f_cat3:'Сорочки', f_cat4:'Штани', f_cat5:'Верхній одяг',
    foot_info:'Інформація', foot_promo:'Промо KISS10', foot_conn:'Зв\u02BCязок',
    foot_hours:'Відповіді: будні 10:00–19:00 (EET)',
    foot_pay:'Оплата: картка онлайн або накладений платіж (демо)',
    foot_ship:'Доставка Новою Поштою 1–2 дні · безкоштовно від 3000 ₴',
    foot_note:'Демо-магазин: ціни, відгуки та контакти — приклад',
    d_promo_ph:'Промокод (KISS10)', d_promo_btn:'Застосувати',
    d_sum:'Сума', d_disc:'Знижка KISS10', d_total:'Разом', d_go:'Оформити (демо)',
    d_empty:'Кошик порожній. Оберіть річ у каталозі — знижку KISS10 застосуєте просто тут.', d_browse:'До каталогу', remove:'прибрати',
    ok_msg:'Демо: замовлення «оформлено», нічого не списано.', empty_cart:'Кошик порожній.',
    ship:'Нова Пошта, 1–2 дні. Безкоштовно від 3000 ₴.',
    info_over:'Доставка та повернення', info_h:'Замовлення, доставка, повернення', info_side:'Умови нижче — демонстраційні для цього демо-магазину.',
    info_ship_t:'Доставка', info_ship_p:'Нова Пошта по Україні — 1–2 дні. Безкоштовно від 3000 ₴ (демо-умова). Оплата: картка онлайн або накладений платіж.',
    info_ret_t:'Повернення', info_ret_p:'Протягом 14 днів з моменту отримання: річ зі збереженою біркою, без слідів носіння. Кошти повертаємо тим самим способом оплати.',
    info_con_t:'Контакти', info_con_p:'hello@kissroom.demoshop.example (демо) · відповідаємо у будні 10:00–19:00 (EET).',
    foot_deliv:'Доставка і повернення',
    title_uk:'KISS ROOM — жіночий одяг: сукні, топи, сорочки, штани | інтернет-магазин', title_en:'KISS ROOM \u2014 women\u2019s clothing: dresses, tops, shirts, trousers | online store',
    ab_over:'Про бренд', ab_h:'Одяг, у якому комфортно щодня', ab_side:'Текст-демо для цього демонстраційного магазину.',
    ab_p1:'KISS ROOM шиє жіночий одяг на щодень і на вихід: сукні, топи, сорочки, штани, спідниці та комплекти. Все починається з крою — лекала перевіряємо на посадці, перш ніж річ їде в продаж.',
    ab_p2:'Склад тканини вказаний у картці кожного товару: бавовна, віскоза, трикотаж, лен, поліестер. Кожну річ можна оглянути в 3D з реального фото — чотири кути до замовлення.',
    fq_over:'Питання та відповіді', fq_h:'Часті питання', fq_side:'Відповіді — демонстраційні для цього демо-магазину.',
    fq_q1:'Як зробити замовлення?', fq_a1:'Оберіть річ у каталозі, додайте розмір і натисніть «До кошика». У кошику застосуйте промокод KISS10 (−10%) і перейдіть до оформлення — це демо-сценарій, гроші не списуються.',
    fq_q2:'Як швидко ви доставляєте?', fq_a2:'Нова Пошта по Україні — 1–2 дні з моменту відправки. Безкоштовно від 3000 ₴ (демо-умова).',
    fq_q3:'Чи можна повернути річ?', fq_a3:'Так — протягом 14 днів з отримання, якщо збережено бірку і немає слідів носіння. Кошти повертаємо тим самим способом оплати.',
    fq_q4:'Як підібрати розмір?', fq_a4:'Скористайтесь розмірною сіткою на цій сторінці та відгуками покупців. Якщо між двома розмірами — обирайте більший.',
    fq_q5:'Як оплатити замовлення?', fq_a5:'Картка онлайн або накладений платіж при отриманні. У цьому демо-магазині обидва способи — імітація.',
    sz_over:'Розмірна сітка', sz_h:'Як обрати розмір', sz_side:'Орієнтовна демо-сітка: обводи тіла в сантиметрах, можлива похибка 1–2 см.',
    sz_t_size:'Розмір', sz_t_chest:'Обхват грудей, см', sz_t_waist:'Талія, см', sz_t_hip:'Обхват стегон, см',
    sz_note:'Сітка орієнтовна (демо). Сумніваєтесь між розмірами — пишіть на hello@kissroom.demoshop.example, підкажемо.',
    foot_brand:'Про бренд', foot_faq:'Питання та відповіді', foot_size:'Розмірна сітка',
    email_toast:'Демо-контакт: лист не відправляється.', n404_h:'Сторінку не знайдено', n404_back:'На головну',
  },
  en: {
    code:'UAH \u20B4',
    logo_sub:'Clothing store · UA',
    nav_catalog:'Catalog', nav_material:'Quality', nav_product3d:'3D view', nav_care:'Care', nav_reviews:'Reviews',
    m_lang:'Language',
    cart:'Cart',
    hero_over:'Womenswear · cut and fit',
    hero_h:'Luxury daily. <em>Choose yours.</em>',
    hero_lede:'Dresses, shirts, trousers, skirts, outerwear and sets. It starts with the cut and ends with the fit — the piece should sit on you, not the other way around.',
    hero_cta:'Shop the catalog', hero_cta2:'Size guide',
    hero_f1:'Eight categories: dresses to outerwear', hero_f2:'3D view from real photos', hero_f3:'Delivery across Ukraine in 1–2 days',
    cat_over:'Catalog', cat_h:'Clothes for every day and out',
    cat_side:'Filter by category, pick a size, spin the real-photo 3D view. Items and prices are a demo mockup (UAH 1750–6900).',
    cat_search:'Search…',
    cats:{all:'All',dress:'Dresses',tops:'Tops',shirts:'Shirts',pants:'Trousers',skirts:'Skirts',outer:'Outerwear',sets:'Sets'},
    sort_def:'Default', sort_cheap:'Price: low', sort_exp:'Price: high', sort_new:'New first',
    empty:'Nothing found. Try another category or word — or reset the filter to All.',
    add:'Add to cart', added:'Added', view3d:'view in 3D', hit:'hit',
    card3d:'View in 3D', card4:'4 angles · real photo', card_save:'−10% with code KISS10',
    t_shirt:'shirt', one:'one size',
    tile1_n:'Cut', tile1_p:'Patterned seams and blocks: the silhouette holds its shape without strain.',
    tile2_n:'Fabrics', tile2_p:'Cotton, viscose, knit, linen — every garment lists its composition on the label.',
    tile3_n:'3D', tile3_p:'Inspect each piece from four angles of the real product photo before ordering.',
    mat_over:'Quality & fabrics', mat_h:'Cut, fit, fabric',
    mat_p:'Fabric follows purpose: cotton and viscose for light dresses, stretch knit for bodycon lines, linen as one material in the range. Beyond that, patterns and seams decide the fit. All specs in this mockup are demonstrative.',
    mat_f1t:'Pattern & seams', mat_f1p:'Waist and side shaping seams build the silhouette instead of fighting it.',
    mat_f2t:'Fit', mat_f2p:'Every style is fitting-checked on samples; see the size chart on the product card.',
    mat_f3t:'Fabrics', mat_f3p:'Range: cotton, viscose, knit, linen. Exact composition on the garment label.',
    v3_over:'3D view', v3_h:'Trust it before you try it',
    v3_side:'3D-from-photo demo: four angles of one real shot — front, side, back, side-back. Drag to orbit, snap with the angle buttons.',
    v3_hint:'Drag to rotate · scroll to zoom', v3_add:'Add to cart',
    v3_demo:'Demo mockup: built from the real product photo; a GLB model is the next pipeline step.',
    v3_static:'3D is unavailable in this browser — showing the real product photo.',
    v3_a1:'Front', v3_a2:'Side', v3_a3:'Back', v3_a4:'Side-back',
    v3_nophoto:'No photo-3D for this item yet — showing a placeholder silhouette (mechanics demo).',
    mat_l:'Fabric', fit_l:'Fit',
    care_over:'Care', care_h:'Making the piece last', care_side:'Four general care rules — always check the garment label for specifics.',
    care1_h:'Wash by label', care1_p:'Most pieces: delicate cycle at 30°C with a mild, bleach-free detergent. Delicate fabrics: hand wash, dry flat.',
    care2_h:'Ironing', care2_p:'Temperature per the label composition; press through a cloth or steam, no pressure on hardware.',
    care3_h:'Storage', care3_p:'Fold knits; hang dresses and shirts on soft hangers, away from direct sunlight.',
    care4_h:'What to avoid', care4_p:'Hot tumble drying, chlorine bleach, perfume sprayed directly onto fabric.',
    rev_over:'Reviews', rev_h:'What those who wear it say',
    rev_side:'Demonstration reviews for the mockup — production pulls real ratings.',
    rev1_q:'The Noir dress is exactly like the photo: waist in place, back zipper sits flat. Matte fabric, no shine.', rev1_w:'dress "Noir"',
    rev2_q:'Second month of daily wear on the Duna trousers: crease intact, colour held. Packaging felt like a gift.', rev2_w:'trousers "Duna"',
    rev3_q:'We spun the set in the photo-based 3D view before buying — and nailed the size.', rev3_w:'set "Ambra"',
    promo_over:'Promo', promo_h:'−10% off your first order with code <em>KISS10</em>',
    promo_p:'Demo terms: valid on the whole catalog until the end of the month. Enter it in the cart or copy it now — a favourite piece gets a little closer.',
    promo_copy:'copy', promo_label:'Promo code', promo_ph:'Your code', promo_apply:'Apply',
    promo_ok:'Code applied: −10% in the cart.', promo_bad:'No such code. Try KISS10.',
    promo_copied:'KISS10 code copied.',
    foot_about:'A womenswear store: cut, fit, honest quality. Fewer pieces, better sewn.',
    foot_shop:'Catalog', f_cat1:'Dresses', f_cat2:'Tops', f_cat3:'Shirts', f_cat4:'Trousers', f_cat5:'Outerwear',
    foot_info:'Information', foot_promo:'Promo KISS10', foot_conn:'Connect',
    foot_hours:'Replies: weekdays 10:00–19:00 (EET)',
    foot_pay:'Payment: card online or cash on delivery (demo)',
    foot_ship:'Nova Poshta 1–2 days · free over 3000 ₴',
    foot_note:'Demo store: prices, reviews and contacts are illustrative',
    d_promo_ph:'Promo code (KISS10)', d_promo_btn:'Apply',
    d_sum:'Subtotal', d_disc:'KISS10 discount', d_total:'Total', d_go:'Checkout (demo)',
    d_empty:'Your cart is empty. Pick a piece in the catalog — apply KISS10 for −10% right here.', d_browse:'Open catalog', remove:'remove',
    ok_msg:'Demo: order "placed", nothing was charged.', empty_cart:'Cart is empty.',
    ship:'Nova Poshta, 1–2 days. Free over UAH 3000.',
    info_over:'Delivery & returns', info_h:'Ordering, delivery, returns', info_side:'The terms below are demonstrative for this demo store.',
    info_ship_t:'Delivery', info_ship_p:'Nova Poshta across Ukraine — 1–2 days. Free over 3000 ₴ (demo term). Payment: card online or cash on delivery.',
    info_ret_t:'Returns', info_ret_p:'Within 14 days of receipt: item with its original label, no wear marks. Refund goes back to the original payment method.',
    info_con_t:'Contact', info_con_p:'hello@kissroom.demoshop.example (demo) · we reply on weekdays 10:00–19:00 EET.',
    foot_deliv:'Delivery and returns',
    title_en:'KISS ROOM \u2014 women\u2019s clothing: dresses, tops, shirts, trousers | online store', title_uk:'KISS ROOM — жіночий одяг: сукні, топи, сорочки, штани | інтернет-магазин',
    ab_over:'About', ab_h:'Clothes that feel easy every day', ab_side:'Demo copy for this demonstration store.',
    ab_p1:'KISS ROOM sews womenswear for every day and for going out: dresses, tops, shirts, trousers, skirts and sets. Everything starts with the cut — we check the fit of every pattern before a piece goes on sale.',
    ab_p2:'The fabric composition is stated on every product card: cotton, viscose, knit, linen, polyester. Each piece can be seen in 3D from a real photo — four angles before you order.',
    fq_over:'Questions & answers', fq_h:'Frequently asked questions', fq_side:'The answers below are demonstrative for this demo store.',
    fq_q1:'How do I place an order?', fq_a1:'Pick a piece in the catalog, choose a size and press "Add to cart". In the cart apply the KISS10 code (−10%) and go to checkout — it is a demo flow, nothing is charged.',
    fq_q2:'How fast do you deliver?', fq_a2:'Nova Poshta across Ukraine — 1–2 days after dispatch. Free over 3000 ₴ (demo term).',
    fq_q3:'Can I return an item?', fq_a3:'Yes — within 14 days of receipt, with the original label kept and no wear marks. The refund goes back to the original payment method.',
    fq_q4:'How do I choose my size?', fq_a4:'Use the size guide further on this page and the customer reviews. If you are between two sizes — pick the larger one.',
    fq_q5:'How can I pay?', fq_a5:'Card online or cash on delivery. In this demo store both methods are simulated.',
    sz_over:'Size guide', sz_h:'How to choose a size', sz_side:'Approximate demo grid: body measurements in centimetres, tolerance 1–2 cm.',
    sz_t_size:'Size', sz_t_chest:'Chest, cm', sz_t_waist:'Waist, cm', sz_t_hip:'Hips, cm',
    sz_note:'The grid is approximate (demo). Between sizes? Write to hello@kissroom.demoshop.example and we will help.',
    foot_brand:'About the brand', foot_faq:'Questions & answers', foot_size:'Size guide',
    email_toast:'Demo contact: no email is sent.', n404_h:'Page not found', n404_back:'Back to home',
  }
};
function t(k){ return (I18N[lang] && I18N[lang][k] !== undefined) ? I18N[lang][k] : I18N.uk[k]; }

/* ---------- products (KISS ROOM · демо-каталог общего магазина одежды) ---------- */
const PRODUCTS = [
  { id:'noir', cat:'dress', sw:'sw-espresso', price:2450, sizes:['XS','S','M','L'],
    img:'assets/product-dress-black.jpg', form:'dress', hex:'#3A3226', badge:'hit',
    name:{uk:'Сукня-міні «Нуар»', en:'Noir mini dress'},
    desc:{uk:'Реальне фото: чорна облягаюча сукня-міні, квадратний виріз, довгий рукав, блискавка по центру спини. Тканина: щільний трикотаж.', en:'Real photo: black bodycon mini, square neck, long sleeve, center-back zipper. Fabric: dense knit.'},
    attr:{uk:'приталена, вище коліна', en:'bodycon, above knee'},
    mat:{uk:'матовий стрейч-трикотаж (демо)', en:'matte stretch knit (demo)'} },
  { id:'verona', cat:'dress', sw:'sw-sage', price:4650, sizes:['XS','S','M','L'],
    form:'dress', hex:'#8FA98C', badge:null,
    name:{uk:'Сукня «Верона»', en:'Verona dress'},
    desc:{uk:'Довга сукня на тонких бретелях, м\u02BCяке драпування, приглушений шавлієвий відтінок. Тканина: віскоза.', en:'Maxi on thin straps with soft drape in a muted sage shade. Fabric: viscose.'},
    attr:{uk:'вільне падіння від стегна', en:'falls free from the hip'},
    mat:{uk:'віскоза (демо)', en:'viscose (demo)'} },
  { id:'luna', cat:'tops', sw:'sw-sand', price:1750, sizes:['XS','S','M','L'],
    form:'top', hex:'#D8C7A8', badge:'new',
    name:{uk:'Топ «Луна»', en:'Luna top'},
    desc:{uk:'Мінімальний топ на бретелях, двошарний, без застібок. Тканина: бавовна.', en:'Minimal strap top, double layer, no closures. Fabric: cotton.'},
    attr:{uk:'прямий, коротка довжина', en:'straight, cropped'},
    mat:{uk:'трикотаж (демо)', en:'knit (demo)'} },
  { id:'nord', cat:'shirts', sw:'sw-mint', price:2850, sizes:['S','M','L','XL'],
    form:'shirt', hex:'#A9C4B0', badge:null,
    name:{uk:'Сорочка «Мінт»', en:'Mint shirt'},
    desc:{uk:'Вільна сорочка прямого крою, перламутрові ґудзики. Тканина: бавовняна сорочкова тканина.', en:'Relaxed straight shirt with mother-of-pearl buttons. Fabric: cotton shirting.'},
    attr:{uk:'вільний крій, оверсайз', en:'relaxed oversized fit'},
    mat:{uk:'бавовна (демо)', en:'cotton (demo)'} },
  { id:'aria', cat:'shirts', sw:'sw-mint', price:2950, sizes:['XS','S','M','L'],
    form:'shirt', hex:'#C4D4C0', badge:null,
    name:{uk:'Сорочка «Арія»', en:'Aria shirt'},
    desc:{uk:'Подовжена сорочка з боковими розрізами, стоїть окремо й у комплекті. Тканина: віскоза з льняним змістом.', en:'Longline shirt with side slits, solo or layered. Fabric: viscose with a linen blend.'},
    attr:{uk:'подовжена, бокові розрізи', en:'longline, side slits'},
    mat:{uk:'бавовна/віскоза (демо)', en:'cotton-blend (demo)'} },
  { id:'duna', cat:'pants', sw:'sw-sand', price:3250, sizes:['XS','S','M','L'],
    form:'pant', hex:'#D8C7A8', badge:null,
    name:{uk:'Штани «Дюна»', en:'Duna trousers'},
    desc:{uk:'Широкі штани пісочного відтінку, посадка на талії, довга стрілка. Тканина: льняна змішана тканина.', en:'Wide-leg sand trousers, waist rise, long crease. Fabric: linen-blend suiting.'},
    attr:{uk:'вільна штанина, висока посадка', en:'wide leg, high rise'},
    mat:{uk:'віскоза-мікс (демо)', en:'viscose blend (demo)'} },
  { id:'sienna', cat:'skirts', sw:'sw-terra', price:2150, sizes:['XS','S','M','L'],
    form:'skirt', hex:'#C0674A', badge:null,
    name:{uk:'Спідниця «Сьєнна»', en:'Siena skirt'},
    desc:{uk:'Спідниця-міді терракотового відтінку, задній розріз, пояс на талії. Тканина: поліестер, матова.', en:'Terracotta midi skirt, back slit, defined waist. Fabric: matte polyester.'},
    attr:{uk:'прямий силует, міді', en:'straight midi'},
    mat:{uk:'трикотаж (демо)', en:'knit (demo)'} },
  { id:'bosco', cat:'outer', sw:'sw-clay', price:6900, sizes:['S','M','L'],
    form:'coat', hex:'#C08552', badge:'new',
    name:{uk:'Тренч «Боско»', en:'Bosco trench'},
    desc:{uk:'Класичний двобортний тренч теплого глиняного відтінку, пояс у тон. Тканина: бавовняний габардин.', en:'Classic double-breasted trench in warm clay, self belt. Fabric: cotton gabardine.'},
    attr:{uk:'колінна довжина, пояс', en:'knee length, belt'},
    mat:{uk:'бавовняний габардін (демо)', en:'cotton gabardine (demo)'} },
  { id:'ambra', cat:'sets', sw:'sw-clay', price:5400, sizes:['S/M','L/XL'],
    form:'shirt', hex:'#C08552', badge:null,
    name:{uk:'Комплект «Амбра»', en:'Ambra set'},
    desc:{uk:'Топ + штани в один відтінок глиняного бежу, пояс-зав\u02BCязка. Тканина: трикотаж у рубчик.', en:'Top + trousers in one clay-beige shade, tie belt. Fabric: ribbed knit.'},
    attr:{uk:'парний комплект, вільна штанина', en:'matched pair, wide leg'},
    mat:{uk:'віскоза (демо)', en:'viscose (demo)'} },
  { id:'notte', cat:'dress', sw:'sw-espresso', price:5200, sizes:['XS','S','M','L'],
    form:'dress', hex:'#6B5A42', badge:null,
    name:{uk:'Вечірня сукня «Нотте»', en:'Notte evening dress'},
    desc:{uk:'Довга сукня глибокого еспресо-відтінку, розкліс від стегна. Тканина: віскоза.', en:'Floor-length dress in deep espresso, flared from the hip. Fabric: viscose.'},
    attr:{uk:'довга, розклісний силует', en:'full length, flared'},
    mat:{uk:'віскоза-мікс (демо)', en:'viscose-blend (demo)'} },
];
const CATS = ['all','dress','tops','shirts','pants','skirts','outer','sets'];

/* ---------- state ---------- */
let filterCat='all', sortMode='def', qStr='';
let cart = []; try { cart = JSON.parse(localStorage.getItem('kr_cart_h')||'[]'); } catch(e){ cart=[]; }
let cartPromoOn = false;
let v3Id = 'noir';

/* ---------- helpers ---------- */
const money = n => n.toLocaleString('uk-UA') + ' \u20B4';
const pname = p => p.name[lang] || p.name.uk;
const pdesc = p => p.desc[lang] || p.desc.uk;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function closeM(){ $('#mnav').classList.remove('open'); }
function goSec(id){ const el = document.getElementById(id); if (!el) return; el.scrollIntoView({behavior: REDUCED ? 'auto':'smooth'}); }
function toast(msg){ const el=$('#toast'); el.textContent=msg; el.classList.add('show'); clearTimeout(toast._t); toast._t=setTimeout(()=>el.classList.remove('show'),2600); }

/* ---------- i18n apply ---------- */
function applyI18n(){
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k = el.getAttribute('data-i18n'); const v = t(k);
    if (typeof v === 'string') el.innerHTML = v;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{ el.placeholder = t(el.getAttribute('data-i18n-ph')); });
  document.querySelectorAll('#sortSel option').forEach(o=>{ o.textContent = t('sort_'+o.value); });
  document.getElementById('vHint').textContent = t('v3_hint');
}
function setLang(l){
  lang = l;
  document.documentElement.lang = (l==='uk') ? 'uk' : 'en';
  document.title = t(l==='uk' ? 'title_uk' : 'title_en');
  try{ localStorage.setItem('kr_lang', l); }catch(e){}
  $('#l-uk').classList.toggle('on', l==='uk');
  $('#l-en').classList.toggle('on', l==='en');
  const mk=$('#m-l-uk'), me=$('#m-l-en');
  if (mk) mk.classList.toggle('on', l==='uk');
  if (me) me.classList.toggle('on', l==='en');
  applyI18n();
  ['#cartPromoNote','#promoNote'].forEach(sel=>{ const el=$(sel); if(el && el.textContent){ el.textContent = t(cartPromoOn ? 'promo_ok' : 'promo_bad'); el.classList.toggle('ok', cartPromoOn); } });
  renderChips(); renderBento(); renderCart(); v3Refresh();
}

/* ---------- catalog ---------- */
function filtered(){
  let list = PRODUCTS.filter(p => (filterCat==='all'||p.cat===filterCat) &&
    (!qStr || (pname(p)+' '+pdesc(p)).toLowerCase().includes(qStr.toLowerCase())));
  if (sortMode==='cheap') list = list.slice().sort((a,b)=>a.price-b.price);
  if (sortMode==='exp')  list = list.slice().sort((a,b)=>b.price-a.price);
  if (sortMode==='new')  list = list.slice().sort((a,b)=>(b.badge==='new')-(a.badge==='new'));
  return list;
}
function renderChips(){
  $('#chips').innerHTML = CATS.map(c=>'<button class="chip'+(filterCat===c?' on':'')+'" onclick="setFilter(\''+c+'\')">'+t('cats')[c]+'</button>').join('');
}
function cardHTML(p){
  const badge = p.badge==='hit' ? '<span class="badge">'+t('hit')+'</span>' : (p.badge==='new' ? '<span class="badge new">New</span>' : '');
  const fabRaw = String((p.mat && (p.mat[lang]||p.mat.uk)) || '').replace(/\s*\((?:демо|demo)\)/i,'');
  const media = '<div class="plate tone-'+p.id+(p.img?' photo':'')+'" onclick="openV3(\''+p.id+'\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openV3(\''+p.id+'\');}" role="button" tabindex="0" aria-label="'+esc(pname(p))+' — '+t('card3d')+'">'+
    (p.img?'<img src="'+p.img+'" alt="'+esc(pname(p))+' — '+(lang==='uk'?'реальне фото, чотири ракурси':'real photo, four views')+'" loading="lazy">':'')+
    '<span class="plate-fx" aria-hidden="true"></span>'+
    badge+
    '<span class="pill3d" aria-hidden="true"><i>\u27F3</i>'+t('card3d')+'</span>'+
    '<span class="pov"><span class="cat">'+t('cats')[p.cat]+'</span><h3>'+esc(pname(p))+'</h3>'+
    (fabRaw?'<span class="fab">'+t('mat_l')+': '+esc(fabRaw)+'</span>':'')+
    '<span class="price">'+money(p.price)+'</span></span>'+
  '</div>';
  return '<article class="card rv">'+ media +
    '<div class="body"><p class="desc">'+esc(pdesc(p))+'</p>'+
    '<div class="sizes">'+p.sizes.map(s=>'<b>'+esc(s)+'</b>').join('')+'</div>'+
    '<div class="foot"><span class="hint4">'+(p.img?t('card4'):t('card_save'))+'</span>'+
    '<button class="add" onclick="quickAdd(\''+p.id+'\',this)">'+t('add')+'</button></div></div></article>';
}
function renderBento(){
  const list = filtered();
  const plain = filterCat!=='all' || qStr || sortMode!=='def';
  let html = '';
  if (!plain) html +=
    '<div class="tile mint rv sheen"><span class="n">'+t('tile1_n')+'</span><p>'+t('tile1_p')+'</p></div>'+
    '<div class="tile sage rv sheen"><span class="n">'+t('tile2_n')+'</span><p>'+t('tile2_p')+'</p></div>'+
    '<div class="tile clay rv sheen"><span class="n">'+t('tile3_n')+'</span><p>'+t('tile3_p')+'</p></div>';
  html += list.length ? list.map(cardHTML).join('') : '<div class="empty">'+t('empty')+'</div>';
  const el = $('#bento');
  el.classList.toggle('has-span', !plain && list.length>0);
  el.innerHTML = html;
  el.querySelectorAll('.rv').forEach(n=>n.classList.add('in'));
}
function setFilter(c){ filterCat=c; renderChips(); renderBento(); }
function setSort(s){ sortMode=s; renderBento(); }
function setQ(v){ qStr=v; renderBento(); }
function quickAdd(id,btn){ addToCart(id, null); if(btn){btn.textContent='✓ '+t('added'); setTimeout(()=>btn.textContent=t('add'),1200);} }

/* ---------- cart ---------- */
function saveCart(){ try{ localStorage.setItem('kr_cart_h', JSON.stringify(cart)); }catch(e){} }
function addToCart(id, size){
  const p = PRODUCTS.find(x=>x.id===id);
  const sz = size || p.sizes[0] || t('one');
  const key = id+'|'+sz;
  const hit = cart.find(i=>i.key===key);
  if (hit) hit.qty++; else cart.push({key, id, sz, qty:1});
  saveCart(); updateBadge(); renderCart(); toast('✓ '+pname(p)+' · '+sz);
}
function updateBadge(){ $('#cartCnt').textContent = cart.reduce((a,i)=>a+i.qty,0); }
function setQty(key,d){ const it=cart.find(i=>i.key===key); if(!it) return; it.qty=Math.max(1,it.qty+d); saveCart(); updateBadge(); renderCart(); }
function removeIt(key){ cart = cart.filter(i=>i.key!==key); saveCart(); updateBadge(); renderCart(); }
function totals(){
  let sum=0;
  cart.forEach(i=>{ const p=PRODUCTS.find(x=>x.id===i.id); if(p) sum+=p.price*i.qty; });
  const disc = cartPromoOn ? Math.round(sum*0.10) : 0;
  return {sum, disc, total:sum-disc};
}
function renderCart(){
  const box=$('#ditems');
  if (!cart.length){ box.innerHTML='<div class="dempty">'+t('d_empty')+'<br><br><span class="ln" onclick="closeCart();goSec(\'catalog\')">'+t('d_browse')+'</span></div>'; }
  else {
    box.innerHTML = cart.map(i=>{
      const p=PRODUCTS.find(x=>x.id===i.id); if(!p) return '';
      return '<div class="ditem"><div class="mini tone-'+p.id+'">'+(p.img?'<img src="'+p.img+'" alt="">':'')+'</div>'+
        '<div><h4>'+esc(pname(p))+'</h4><div class="meta">'+esc(i.sz)+' · '+money(p.price)+'</div>'+
        '<div class="qty"><button onclick="setQty(\''+i.key+'\',-1)" aria-label="minus">−</button><span>'+i.qty+'</span><button onclick="setQty(\''+i.key+'\',1)" aria-label="plus">+</button></div>'+
        '<br><span class="rm" onclick="removeIt(\''+i.key+'\')">'+t('remove')+'</span></div>'+
        '<span class="p">'+money(p.price*i.qty)+'</span></div>';
    }).join('');
  }
  const {sum,disc,total}=totals();
  $('#dSum').textContent = money(sum);
  $('#dDiscRow').style.display = disc? 'flex':'none';
  $('#dDisc').textContent = '−'+money(disc);
  $('#dTotal').textContent = money(total);
}
function openCart(){ $('#drawer').classList.add('open'); $('#bd').classList.add('open'); const c=$('#drawer .dclose'); if(c) setTimeout(()=>c.focus(),80); }
function closeCart(){ const was=$('#drawer').contains(document.activeElement); $('#drawer').classList.remove('open'); $('#bd').classList.remove('open'); if(was){ const b=$('.cartbtn'); if(b) b.focus(); } }
function applyCartPromo(){
  const v = $('#cartPromo').value.trim().toUpperCase();
  const note = $('#cartPromoNote');
  if (v==='KISS10'){ cartPromoOn=true; note.textContent=t('promo_ok'); note.classList.add('ok'); }
  else { cartPromoOn=false; note.textContent=t('promo_bad'); note.classList.remove('ok'); }
  renderCart();
}
function checkout(){
  if(!cart.length){ toast(t('empty_cart')); return; }
  cart=[]; cartPromoOn=false; saveCart(); const cp=$('#cartPromo'); if(cp) cp.value=''; const cn=$('#cartPromoNote'); if(cn){ cn.textContent=''; cn.classList.remove('ok'); } updateBadge(); renderCart(); closeCart();
  toast(t('ok_msg'));
}
function promoGo(e){
  e.preventDefault();
  const v=$('#promoInput').value.trim().toUpperCase();
  const n=$('#promoNote');
  if(v==='KISS10'){ cartPromoOn=true; n.textContent=t('promo_ok'); n.classList.add('ok'); renderCart(); }
  else { cartPromoOn=false; n.textContent=t('promo_bad'); n.classList.remove('ok'); renderCart(); }
  return false;
}
function copyCode(){
  const done=()=>toast(t('promo_copied'));
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText('KISS10').then(done).catch(done);
  else done();
}

/* ============================================================
   3D — three.js r128
   ============================================================ */
function webglOK(){ try{ const c=document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl')||c.getContext('experimental-webgl'))); }catch(e){ return false; } }
const HAS3D = webglOK() && !!window.THREE;
if (!HAS3D) document.body.classList.add('no-webgl');
const DPR = Math.min(window.devicePixelRatio||1, 2);

/* ---------- HERO: abstract fabric drape (generic) ---------- */
(function(){
  if (!HAS3D) return;
  const canvas = $('#fabric-canvas');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true, preserveDrawingBuffer:true}); }
  catch(e){ document.body.classList.add('no-webgl'); return; }
  renderer.setPixelRatio(DPR);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  camera.position.set(0, 0.4, 6.4);

  const uniforms = {
    uTime:{value:0},
    uDeep:{value:new THREE.Color('#2A2116')},
    uMid:{value:new THREE.Color('#8FA98C')},
    uLite:{value:new THREE.Color('#D8C7A8')},
    uWarm:{value:new THREE.Color('#C08552')}
  };
  const VSH = [
    'uniform float uTime;',
    'varying vec3 vPos; varying vec3 vN; varying float vH;',
    'float hgt(vec2 p, float t){',
    '  return sin(p.x*1.7 + t*0.55)*0.30',
    '       + sin(p.y*1.25 + t*0.42)*0.22',
    '       + sin((p.x*3.0 + p.y*2.2) + t*0.85)*0.10;',
    '}',
    'void main(){',
    '  vec3 pos = position;',
    '  float t = uTime;',
    '  pos.z += hgt(pos.xy, t);',
    '  float e = 0.24;',
    '  float dx = hgt(pos.xy+vec2(e,0.0),t) - hgt(pos.xy-vec2(e,0.0),t);',
    '  float dy = hgt(pos.xy+vec2(0.0,e),t) - hgt(pos.xy-vec2(0.0,e),t);',
    '  vN = normalize(vec3(-dx/(2.0*e), -dy/(2.0*e), 1.0));',
    '  vH = pos.z; vPos = pos;',
    '  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos,1.0);',
    '}'
  ].join('\n');
  const FSH = [
    'precision highp float;',
    'uniform vec3 uDeep,uMid,uLite,uWarm;',
    'varying vec3 vPos; varying vec3 vN; varying float vH;',
    'void main(){',
    '  vec3 N = normalize(vN);',
    '  vec3 V = normalize(vec3(0.0,0.0,1.0));',
    '  vec3 L = normalize(vec3(-0.45,0.55,0.75));',
    '  float dif = max(dot(N,L),0.0);',
    '  float sp  = pow(max(dot(reflect(-L,N),V),0.0),26.0);',
    '  float fr  = pow(1.0-max(dot(N,V),0.0),2.0);',
    '  float m = smoothstep(-0.5,0.55,vH);',
    '  vec3 base = mix(uDeep,uMid,m);',
    '  base += uWarm * smoothstep(0.05,0.6,vPos.x) * 0.14;',
    '  vec3 col = base*(0.40+0.68*dif) + uLite*(sp*0.85) + uLite*fr*0.22;',
    '  gl_FragColor = vec4(col,1.0);',
    '}'
  ].join('\n');
  const geo = new THREE.PlaneGeometry(10.5, 6.2, 110, 70);
  const mat = new THREE.ShaderMaterial({uniforms, vertexShader:VSH, fragmentShader:FSH, side:THREE.DoubleSide});
  const cloth = new THREE.Mesh(geo, mat);
  cloth.position.set(2.05, -0.1, 0);
  cloth.rotation.set(-0.14, 0.42, -0.06);
  scene.add(cloth);

  function resize(){
    const r = canvas.parentElement.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / Math.max(1,r.height);
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  let visible = true;
  new IntersectionObserver(es=>{ visible = es[0].isIntersecting; }, {threshold:0}).observe(canvas);
  let raf=null, tt=0;
  function frame(){
    tt += 0.016;
    uniforms.uTime.value = tt;
    cloth.rotation.y = 0.42 + Math.sin(tt*0.06)*0.05;
    renderer.render(scene, camera);
    if (!REDUCED && visible) raf = requestAnimationFrame(frame);
  }
  renderer.render(scene, camera);
  if (!REDUCED) raf = requestAnimationFrame(frame);
  /* hero parallax (сдержанный) */
  if (!REDUCED && window.gsap){
    gsap.to('.hero .hero-grid', {yPercent:-14, opacity:.25, ease:'none',
      scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
  }
})();

/* ---------- QUALITY: macro fabric weave ---------- */
(function(){
  if (!HAS3D) { const c=$('#macro-canvas'); if(c) c.style.display='none'; const p=$('#macro-panel'); if(p) p.style.background='linear-gradient(135deg,#2C251B,#211C15)'; return; }
  const canvas = $('#macro-canvas');
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true, preserveDrawingBuffer:true});
  renderer.setPixelRatio(DPR);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 4/5, 0.1, 20);
  camera.position.set(0,0,3.2);
  const u = { uTime:{value:0}, a:{value:new THREE.Color('#211C15')}, b:{value:new THREE.Color('#8FA98C')}, c:{value:new THREE.Color('#D8C7A8')} };
  const vs = ['uniform float uTime; varying vec2 vUv; varying float vH;',
    'void main(){ vUv = uv;',
    ' vec3 p = position;',
    ' p.z += sin(p.x*3.1 + uTime*0.5)*0.16 + sin(p.y*4.4 - uTime*0.42)*0.11 + sin((p.x+p.y)*6.0 + uTime*0.8)*0.04;',
    ' vH = p.z;',
    ' gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }'].join('\n');
  const fs = ['precision highp float; varying vec2 vUv; varying float vH; uniform vec3 a,b,c;',
    'void main(){',
    ' float m = smoothstep(-0.25,0.28,vH);',
    ' vec3 col = mix(a,b,m);',
    ' col = mix(col,c,smoothstep(0.2,0.3,vH)*0.7);',
    ' float g = abs(sin(vUv.x*160.0))*0.03 + abs(sin(vUv.y*160.0))*0.03;',
    ' gl_FragColor = vec4(col+g,1.0); }'].join('\n');
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(4,4,80,80), new THREE.ShaderMaterial({uniforms:u, vertexShader:vs, fragmentShader:fs}));
  mesh.rotation.set(0.25,-0.3,0.1);
  scene.add(mesh);
  function resize(){
    const r = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(1,r.width), h = w*1.25;
    canvas.style.height = h+'px';
    renderer.setSize(w,h,false);
    camera.aspect = w/h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();
  let vis=false, raf=null, tt=0;
  new IntersectionObserver(es=>{ vis = es[0].isIntersecting; if(vis && !REDUCED && !raf) loop(); },{threshold:0.1}).observe(canvas);
  function loop(){ if(!vis) { raf=null; return; } tt+=0.016; u.uTime.value=tt; renderer.render(scene,camera); raf=requestAnimationFrame(loop); }
  renderer.render(scene,camera);
})();

/* ---------- PRODUCT 3D viewer: реальне фото → 4 кути огляду + OrbitControls ----------
   Демо механіки 3D-з-фото (production-пайплайн — окремо, пізніше):
   колаж 2x2 з assets/product-dress-black.jpg ріжеться на 4 квадранти
   (перед / бок / зад / бок-ззаду) і обертається як турибель огляду.
   Сидло для реального GLB: замість buildTurntable() — завантаження
   моделі в group через GLTFLoader, решта механіки без змін. */
let v3 = null;
let v3AngIdx = 0, v3AngTarget = null;
(function(){
  const canvas = $('#viewer-canvas');
  if (!HAS3D){
    canvas.style.display='none';
    const im = document.createElement('img');
    im.src = 'assets/product-dress-black.jpg';
    im.alt = 'KISS ROOM — сукня «Нуар», реальне фото (чотири ракурси)';
    im.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:radial-gradient(60% 50% at 50% 40%,rgba(143,169,140,.20),transparent 70%),#211C15';
    canvas.parentElement.insertBefore(im, $('#vHint'));
    $('#vHint').textContent = t('v3_static');
    $('#vHint').style.color = 'var(--sand)';
    return;
  }
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true, preserveDrawingBuffer:true});
  renderer.setPixelRatio(DPR);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.set(0, 1.05, 4.7);
  scene.add(new THREE.AmbientLight(0xEDE6D8, 0.85));
  const key = new THREE.DirectionalLight(0xF2E3C4, 0.8); key.position.set(3,4,4); scene.add(key);

  let controls = null;
  if (THREE.OrbitControls){
    controls = new THREE.OrbitControls(camera, canvas);
    controls.enableDamping = true; controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 2.6; controls.maxDistance = 7;
    controls.target.set(0, 0.78, 0);
    controls.autoRotate = !REDUCED; controls.autoRotateSpeed = 1.0;
  }
  const group = new THREE.Group(); scene.add(group);

  const QUADS = [ {ox:0,   oy:0.5},  /* перед */
                  {ox:0.5, oy:0.5},  /* бок */
                  {ox:0,   oy:0},    /* зад */
                  {ox:0.5, oy:0} ];  /* бок-ззаду */
  const R = 1.18, PW = 1.52;
  let baseTex = null, loaded = false, placeholderHex = '#C08552';

  function clearGroup(){
    while(group.children.length){
      const c = group.children.pop();
      if (c.geometry) c.geometry.dispose();
      if (c.material){ if (c.material.map) c.material.map.dispose(); c.material.dispose(); }
    }
    group.rotation.y = 0; v3AngTarget = null;
  }
  function buildTurntable(){
    clearGroup();
    QUADS.forEach((q,i)=>{
      const tx = baseTex.clone(); tx.needsUpdate = true;
      tx.repeat.set(0.5, 0.5); tx.offset.set(q.ox, q.oy);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(PW, PW), new THREE.MeshBasicMaterial({map:tx, side:THREE.DoubleSide}));
      const ang = i*Math.PI/2;
      m.position.set(Math.sin(ang)*R, 0.78, Math.cos(ang)*R);
      m.rotation.y = ang;
      group.add(m);
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(R+0.42, R+0.56, 72), new THREE.MeshBasicMaterial({color:0x8FA98C, transparent:true, opacity:0.30, side:THREE.DoubleSide}));
    ring.rotation.x = -Math.PI/2; ring.position.y = 0.004; group.add(ring);
  }
  function buildPlaceholder(){
    clearGroup();
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.7), new THREE.MeshStandardMaterial({color:placeholderHex, roughness:0.45, metalness:0.04, side:THREE.DoubleSide}));
    m.position.y = 0.85; group.add(m);
  }
  function showProduct(p){
    placeholderHex = p.hex || placeholderHex;
    if (p.img && loaded) buildTurntable();
    else buildPlaceholder();
    kick();
  }
  new THREE.TextureLoader().load('assets/product-dress-black.jpg', tex=>{
    if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    try { tex.anisotropy = renderer.capabilities.getMaxAnisotropy(); } catch(e){}
    baseTex = tex; loaded = true;
    const p = PRODUCTS.find(x=>x.id===v3Id);
    if (p && p.img) buildTurntable();
    kick();
  }, undefined, ()=>{
    /* file:// або CORS: текстура недоступна WebGL — показуємо реальне фото DOM-шаром */
    loaded = false;
    const wrap = canvas.parentElement;
    if (!wrap.querySelector('.v-imgfb')){
      const im = document.createElement('img');
      im.className = 'v-imgfb';
      im.src = 'assets/product-dress-black.jpg';
      im.alt = 'KISS ROOM — сукня «Нуар», реальне фото (чотири ракурси)';
      im.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:radial-gradient(60% 50% at 50% 40%,rgba(143,169,140,.20),transparent 70%),#211C15;z-index:1';
      wrap.appendChild(im);
      canvas.style.visibility = 'hidden';
    }
    $('#vHint').textContent = t('v3_static');
    const a = $('#vAng'); if (a) a.style.display = 'none';
    const nt = $('#vNote'); if (nt) nt.textContent = t('v3_static');
  });

  function resize(){
    const r = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(1, r.width), h = Math.max(1, r.height);
    renderer.setSize(w, h, false);
    camera.aspect = w/h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();
  let vis = true;
  new IntersectionObserver(es=>{ vis = es[0].isIntersecting; if (vis) kick(); }, {threshold:0}).observe(canvas);
  let raf = null;
  function loop(){
    raf = null;
    if (REDUCED || !vis) { renderer.render(scene, camera); return; }
    if (v3AngTarget !== null){
      let d = v3AngTarget - group.rotation.y;
      while (d >  Math.PI) d -= Math.PI*2;
      while (d < -Math.PI) d += Math.PI*2;
      if (Math.abs(d) < 0.006){ group.rotation.y = v3AngTarget; v3AngTarget = null; }
      else group.rotation.y += d*0.10;
    }
    if (controls) controls.update();
    renderer.render(scene, camera);
    raf = requestAnimationFrame(loop);
  }
  function kick(){ if (!raf){ raf = requestAnimationFrame(loop); } }
  v3 = {
    show: showProduct,
    snap(i){
      v3AngTarget = -i*Math.PI/2;
      if (REDUCED){ let d = v3AngTarget - group.rotation.y;
        while (d >  Math.PI) d -= Math.PI*2;
        while (d < -Math.PI) d += Math.PI*2;
        group.rotation.y += d; renderer.render(scene, camera); }
      else kick();
    },
    renderer, scene, camera, loop: kick
  };
  renderer.render(scene, camera);
  setTimeout(kick, 400);
  setTimeout(kick, 1500);
})();

function openV3(id){ v3Id = id; v3AngIdx = 0; v3Refresh(); goSec('product3d'); }
function v3Snap(i){
  v3AngIdx = i;
  if (v3 && v3.snap) v3.snap(i);
  document.querySelectorAll('#vAng button').forEach((b,j)=>b.classList.toggle('on', j===i));
}
function v3Refresh(){
  const p = PRODUCTS.find(x=>x.id===v3Id); if(!p) return;
  $('#vCat').textContent = t('cats')[p.cat];
  $('#vName').textContent = pname(p);
  $('#vSizes').innerHTML = p.sizes.map(s=>'<b>'+esc(s)+'</b>').join('');
  $('#vAttr').innerHTML = '<b>'+t('mat_l')+':</b> '+esc((p.mat && (p.mat[lang]||p.mat.uk)) || '—')+' · <b>'+t('fit_l')+':</b> '+esc(p.attr[lang]||p.attr.uk);
  $('#vPrice').textContent = money(p.price);
  $('#vAdd').onclick = ()=>addToCart(p.id, null);
  const note = $('#vNote');
  if (note) note.textContent = p.img ? t('v3_demo') : t('v3_nophoto');
  const ang = $('#vAng');
  if (ang){
    ang.style.display = p.img ? 'flex' : 'none';
    ang.innerHTML = ['v3_a1','v3_a2','v3_a3','v3_a4'].map((k,i)=>'<button class="'+(i===v3AngIdx?'on':'')+'" onclick="v3Snap('+i+')">'+t(k)+'</button>').join('');
  }
  $('#vSel').innerHTML = PRODUCTS.map(x=>'<button class="'+(x.id===v3Id?'on':'')+'" onclick="openV3(\''+x.id+'\')">'+esc(pname(x))+'</button>').join('');
  if (v3){ v3.show(p); v3.loop(); }
}

/* ---------- header scroll + reveal + motion ---------- */
window.addEventListener('scroll', ()=>{ $('#hdr').classList.toggle('scrolled', window.scrollY>10); }, {passive:true});

function revealInit(){
  if (REDUCED){ document.querySelectorAll('.rv').forEach(n=>n.classList.add('in')); return; }
  const forceIn = ()=>{ document.body.setAttribute('data-force-reveal','1'); document.querySelectorAll('.rv').forEach(n=>{ try{ gsap.set(n,{clearProps:'all'}); }catch(e){} n.removeAttribute('style'); n.classList.add('in'); }); };
  if (window.gsap && window.ScrollTrigger){
    gsap.registerPlugin(ScrollTrigger);
    document.querySelectorAll('.rv').forEach(el=>{
      if (el.classList.contains('in')) return;
      gsap.fromTo(el, {autoAlpha:0, y:30}, {autoAlpha:1, y:0, duration:.8, ease:'power2.out',
        scrollTrigger:{trigger:el, start:'top 88%', once:true}});
    });
    ScrollTrigger.refresh();
    /* страховка: невидимая/throttled вкладка (headless, фоновый таб) — всё видимо сразу;
       на видимом таке хореография ScrollTrigger сохраняется */
    const guard = ()=>{
      if (document.visibilityState === 'visible') return;
      document.querySelectorAll('.rv').forEach(n=>{ try{ gsap.getTweensOf(n).forEach(w=>w.kill()); }catch(e){} });
      if(window.ScrollTrigger) ScrollTrigger.getAll().forEach(st=>st.kill());
      forceIn();
    };
    setTimeout(guard, 1500);
    document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible') setTimeout(revealVisibleGuard,300); });
    function revealVisibleGuard(){
      const hiddenNow = document.querySelectorAll('.rv:not(.in)').length;
      if (hiddenNow && Date.now() - started > 2500){
        if(window.ScrollTrigger) ScrollTrigger.getAll().forEach(st=>st.kill());
        forceIn();
      }
    }
    const started = Date.now();
  } else {
    const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:0.12});
    document.querySelectorAll('.rv').forEach(n=>io.observe(n));
    setTimeout(forceIn, 1600);
  }
}

/* ---------- init ---------- */
applyI18n();
renderChips();
renderBento();
updateBadge();
renderCart();
v3Refresh();
revealInit();
const bootLang = (()=>{ const p = new URLSearchParams(location.search).get('lang'); if (p==='en'||p==='uk') return p; let saved = null; try{ saved = localStorage.getItem('kr_lang'); }catch(e){} return saved==='en' ? 'en' : 'uk'; })();
if (bootLang === 'en') setLang('en'); else document.title = t('title_uk');
['click','keydown'].forEach(evType=>{ document.addEventListener(evType, (ev)=>{ if (evType==='keydown' && ev.key!=='Enter' && ev.key!==' ') return; const m = ev.target && ev.target.closest ? ev.target.closest('.mail-demo') : null; if (!m) return; ev.preventDefault(); toast(t('email_toast')); }); });
window.addEventListener('load', ()=>{ if(!REDUCED && window.ScrollTrigger) ScrollTrigger.refresh(); });
document.addEventListener('keydown', e=>{ if (e.key==='Escape'){ closeCart(); const mn=$('#mnav'); if (mn) mn.classList.remove('open'); } });
