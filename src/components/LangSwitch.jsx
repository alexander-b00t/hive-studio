// LangSwitch island — SEO-перемикання EN↔UA посиланнями на / та /uk/ (порт контракту
// site/site.js §0b + spec COMPONENTS.md §2.2). JS лише дублює вибір у localStorage.hive_lang.
// Монтується на #langSwitch у Nav.astro з client:load; props: lang ('en'|'uk').
import { Fragment } from 'react';

const B = import.meta.env.BASE_URL || '/';
const LOCALES = [
  { code: 'en', label: 'EN', href: B },
  { code: 'uk', label: 'UA', href: B + 'uk/' },
  { code: 'ru', label: 'RU', href: B + 'ru/' },
];

export default function LangSwitch({ lang = 'en' }) {
  // подія-хендлер, не effect: пишаємо hive_lang у момент кліку (passive стосовно навігації)
  const remember = (code) => () => {
    try { window.localStorage.setItem('hive_lang', code); } catch (e) { /* приватний режим */ }
  };
  return (
    <div className="lang-pill" id="langSwitch" role="group" aria-label="Language / Мова">
      {LOCALES.map((l, i) => (
        <Fragment key={l.code}>
          {i > 0 ? <span className="lang-sep" aria-hidden="true">|</span> : null}
          <a
            className="lang-opt"
            href={l.href}
            data-lang={l.code}
            aria-current={l.code === lang ? 'page' : undefined}
            onClick={remember(l.code)}
          >
            {l.label}
          </a>
        </Fragment>
      ))}
    </div>
  );
}
