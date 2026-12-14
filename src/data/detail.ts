// Единственный источник состава/порядка detail-страниц (PAGES-SPEC §5):
// slug → kind, демо-слот, цена (канонічний ключ існуючого словника), related, hint-таргет.
// Маркетингові імена пакетів (узгодження): start/zapis/rost — НЕ fix-48h/care-monthly/boost.
export type Kind = 'service' | 'package';
export type Slug = 'landing-page' | 'booking-bot' | 'shop-bot' | 'start' | 'zapis' | 'rost';

export interface DetailEntry {
  kind: Kind;
  slug: Slug;
  /** demo: mock = mock-SVG заглушка (badge-demo), island = DemoBot React island, none = слот пропускається */
  demo: 'mock' | 'island' | 'none';
  mock?: string; // svg path-и для mock-слота (той самий прийом, що .case-mock)
  priceKey: string; // існуючий ключ словника з «from $X / від X ₴»
  related: Slug[];
  noteTarget: Slug; // куди веде рядок page.<slug>.related
}

const ICON_LANDING = '<path d="M13 3 5 14h5l-1 7 8-11h-5l1-7Z"/>';
const ICON_BAG = '<path d="M4 8h16l-1.4 11a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8L4 8Z"/><path d="M8.5 11V7a3.5 3.5 0 0 1 7 0v4"/>';

export const DETAILS: Record<Slug, DetailEntry> = {
  'landing-page': { kind: 'service', slug: 'landing-page', demo: 'mock', mock: ICON_LANDING, priceKey: 'pkgs.p1.price', related: ['booking-bot', 'shop-bot', 'start'], noteTarget: 'booking-bot' },
  'booking-bot': { kind: 'service', slug: 'booking-bot', demo: 'island', priceKey: 'pkgs.p2.price', related: ['landing-page', 'shop-bot', 'zapis'], noteTarget: 'landing-page' },
  'shop-bot': { kind: 'service', slug: 'shop-bot', demo: 'mock', mock: ICON_BAG, priceKey: 'pkgs.p3.price', related: ['landing-page', 'booking-bot', 'rost'], noteTarget: 'landing-page' },
  start: { kind: 'package', slug: 'start', demo: 'mock', mock: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 8h7M7 11.5h10"/>', priceKey: 'pkgs.p1.price', related: ['zapis', 'landing-page', 'booking-bot'], noteTarget: 'zapis' },
  zapis: { kind: 'package', slug: 'zapis', demo: 'none', priceKey: 'pkgs.p2.price', related: ['rost', 'booking-bot', 'start'], noteTarget: 'rost' },
  rost: { kind: 'package', slug: 'rost', demo: 'island', priceKey: 'pkgs.p3.price', related: ['zapis', 'shop-bot', 'landing-page'], noteTarget: 'zapis' },
};

export const slugsFor = (kind: Kind): DetailEntry[] =>
  (Object.values(DETAILS) as DetailEntry[]).filter((d) => d.kind === kind);

export const detailPath = (slug: Slug): string => `${DETAILS[slug].kind}s/${slug}/`;
