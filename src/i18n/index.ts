// Хелпер i18n: плоскі dot-ключі, словники 1:1 (607 ключів кожен), 3 мови EN/UA/RU.
// Валюты уже в словниках: EN/RU «from $100», UA «від 4 000 ₴» — тут не форматувати.
import en from './en.json';
import uk from './uk.json';
import ru from './ru.json';

export type Lang = 'en' | 'uk' | 'ru';

const dicts: Record<Lang, Record<string, string>> = {
  en: en as Record<string, string>,
  uk: uk as Record<string, string>,
  ru: ru as Record<string, string>,
};

/** t(key, lang) → рядок словника; fallback на EN; інакше сам ключ (видно діру). */
export function t(key: string, lang: Lang = 'en'): string {
  return dicts[lang]?.[key] ?? dicts.en[key] ?? key;
}

/** Префікс маршруту мови: en='/', uk='/uk/', ru='/ru/'. */
export function localeBase(lang: Lang): string {
  return lang === 'en' ? '/' : '/' + lang + '/';
}
