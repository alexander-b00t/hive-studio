// JSON-LD конструкторы (SEO-FIXES §A2): только видимый контент страницы, без выдуманных claims.
// Абсолютные URL под site из astro.config (https://alexander-b00t.github.io/hive-studio/).
import { t, type Lang } from '../i18n';
import en from '../i18n/en.json';
import { DETAILS, detailPath, type Slug } from '../data/detail';

export const ORIGIN = 'https://alexander-b00t.github.io/hive-studio/';
export const BOT_URL = 'https://t.me/hive_studio_bot';

const loc = (lang: Lang, p = '') =>
  new URL((lang === 'en' ? '' : lang + '/') + p, ORIGIN).href;

// «from $180» / «від 7 000 ₴» -> { minPrice, currency } (UAH только в UA-локали, как на странице)
export function parsePrice(key: string, lang: Lang): { min: string; cur: string } {
  const s = t(key, lang);
  const digits = (s.replace(/\s|\u00A0/g, '').match(/[\d.,]+/) || ['0'])[0].replace(/[.,](?=\d{3}\b)/g, '');
  return { min: digits, cur: lang === 'uk' ? 'UAH' : 'USD' };
}

export function organization(lang: Lang) {
  return {
    '@type': 'Organization',
    '@id': loc(lang) + '#org',
    name: 'Hive Studio',
    url: loc(lang),
    logo: loc(lang, 'og.png'),
    description: t('meta.description', lang),
    slogan: 'capture your leads',
    sameAs: [BOT_URL],
  };
}

export function website(lang: Lang) {
  return {
    '@type': 'WebSite',
    '@id': loc(lang) + '#website',
    url: loc(lang),
    name: 'Hive Studio',
    inLanguage: lang === 'en' ? 'en' : lang === 'uk' ? 'uk' : 'ru',
    publisher: { '@id': loc(lang) + '#org' },
  };
}

// FAQPage ровно из видимого аккордеона Faq.astro (faq.q1–q15/a1–a15)
export function faqPage(lang: Lang) {
  const main = Object.keys(en)
    .map((k) => /^faq\.q(\d+)$/.exec(k))
    .filter(Boolean)
    .map((m) => Number(m![1]))
    .sort((a, b) => a - b)
    .map((n) => ({
      '@type': 'Question',
      name: t(`faq.q${n}`, lang),
      acceptedAnswer: { '@type': 'Answer', text: t(`faq.a${n}`, lang) },
    }));
  return { '@type': 'FAQPage', '@id': loc(lang) + '#faq', mainEntity: main };
}

// FAQPage деталки ровно из видимого аккордеона DetailPage.astro (page.<slug>.faq.qN/aN, N по EN-словнику)
export function detailFaqPage(lang: Lang, slug: Slug) {
  const main = Object.keys(en)
    .filter((k) => k.startsWith(`page.${slug}.faq.q`))
    .map((k) => Number(/\.q(\d+)$/.exec(k)![1]))
    .sort((a, b) => a - b)
    .map((n) => ({
      '@type': 'Question',
      name: t(`page.${slug}.faq.q${n}`, lang),
      acceptedAnswer: { '@type': 'Answer', text: t(`page.${slug}.faq.a${n}`, lang) },
    }));
  return { '@type': 'FAQPage', '@id': loc(lang, detailPath(slug)) + '#faq', mainEntity: main };
}

export function breadcrumbs(lang: Lang, slug: Slug) {
  const d = DETAILS[slug];
  return {
    '@type': 'BreadcrumbList',
    '@id': loc(lang, detailPath(slug)) + '#breadcrumb',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('detail.breadcrumb_home', lang), item: loc(lang) + '#top' },
      {
        '@type': 'ListItem', position: 2,
        name: t(d.kind === 'service' ? 'nav.pages' : 'nav.packages', lang),
        item: loc(lang) + (d.kind === 'service' ? '#services' : '#prices'),
      },
      { '@type': 'ListItem', position: 3, name: t(`page.${slug}.title`, lang), item: loc(lang, detailPath(slug)) },
    ],
  };
}

export function serviceLd(lang: Lang, slug: Slug) {
  const d = DETAILS[slug];
  const url = loc(lang, detailPath(slug));
  const price = parsePrice(d.priceKey, lang);
  const node: Record<string, unknown> = {
    '@type': 'Service',
    '@id': url + '#service',
    name: t(`page.${slug}.title`, lang),
    description: t(`page.${slug}.seo.description`, lang),
    url,
    provider: { '@id': loc(lang) + '#org' },
    serviceType: d.kind === 'service' ? 'web-development' : 'business-package',
    areaServed: 'Online',
  };
  if (d.kind === 'package') {
    node.offers = {
      '@type': 'Offer',
      price: price.min,
      priceCurrency: price.cur,
      availability: 'https://schema.org/InStock',
      url,
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: price.min,
        priceCurrency: price.cur,
      },
    };
  }
  return node;
}

// блоки для главной (Organization + WebSite + FAQPage — SEO-FIXES §A2)
export const homeBlocks = (lang: Lang) => [organization(lang), website(lang), faqPage(lang)];
// блоки для деталки (Service[/Offer для пакетов] + BreadcrumbList + FAQPage из видимого FAQ)
export const detailBlocks = (lang: Lang, slug: Slug) => [
  organization(lang),
  serviceLd(lang, slug),
  breadcrumbs(lang, slug),
  detailFaqPage(lang, slug),
];
