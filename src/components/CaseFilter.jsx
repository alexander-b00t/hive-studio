// CaseFilter island — фільтр + муровка фото-кейсів (мова макета design-site page-cases):
// .case з .ph (стокове фото ніші), .ov overlay, .niche, .feat-чыпы, .dtag «demo concept».
// SSR рендерить повну сітку (SEO/no-JS бачить усі 6 кейсів), гідратація додає фільтрацію.
// Контракт DOM: .filters/.fbtn(.on)/#caseGrid/.case/.card-hidden — без .rv в ісланді.
import { useState } from 'react';
import { t } from '../i18n';

const B = import.meta.env.BASE_URL || '/';

const FILTERS = [
  ['all', 'cases.filter_all'],
  ['beauty', 'cases.filter_beauty'],
  ['horeca', 'cases.filter_horeca'],
  ['med', 'cases.filter_medical'],
  ['auto', 'cases.filter_auto'],
  ['fit', 'cases.filter_fitness'],
  ['masters', 'cases.filter_masters'],
];

// Фото-пул design-site/photos (стоки Pexels, див. public/credits.md) — demo-концепти.
const CASES = [
  ['beauty', 'cases.c1', 'barbershop.jpg', '50% 18%'],
  ['horeca', 'cases.c2', 'cafe.jpg', '50% 22%'],
  ['med', 'cases.c3', 'dental.jpg', '50% 16%'],
  ['auto', 'cases.c4', 'auto.jpg', '50% 30%'],
  ['fit', 'cases.c5', 'fitness.jpg', '50% 30%'],
  ['masters', 'cases.c6', 'master.jpg', '50% 30%'],
];

const NICHE_KEY = Object.fromEntries(FILTERS);

export default function CaseFilter({ lang }) {
  const [active, setActive] = useState('all');
  return (
    <>
      <div className="filters" role="group" aria-label={t('cases.filter_aria', lang)}>
        {FILTERS.map(([id, key]) => (
          <button
            key={id}
            type="button"
            className={active === id ? 'fbtn on' : 'fbtn'}
            aria-pressed={active === id}
            data-filter={id}
            onClick={() => setActive(id)}
          >
            {t(key, lang)}
          </button>
        ))}
      </div>
      <div className="cases-masonry" id="caseGrid">
        {CASES.map(([cat, key, img, pos]) => (
          <article
            key={key}
            className={active !== 'all' && cat !== active ? 'case card-hidden' : 'case'}
            data-cat={cat}
          >
            <img
              className="ph"
              src={`${B}photos/${img}`}
              alt={t(NICHE_KEY[cat], lang)}
              loading="lazy"
              style={{ objectPosition: pos }}
            />
            <span className="ov" aria-hidden="true" />
            <span className="dtag abs">{t('cases.badge', lang)}</span>
            <div className="body">
              <div className="niche">{t(NICHE_KEY[cat], lang)}</div>
              <h3>{t(`${key}.title`, lang)}</h3>
              <p>{t(`${key}.body`, lang)}</p>
              <div className="feat">
                <span>{t(`${key}.f1`, lang)}</span>
                <span>{t(`${key}.f2`, lang)}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
