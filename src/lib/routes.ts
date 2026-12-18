import { properties } from '../data/properties';
import { guides } from '../data/guides';
import { informationPages } from '../data/pages';
export const localizedPages = [
  { en: '/', label: 'Апартаменты в Раваи, Пхукет' },
  { en: '/stays/', label: 'Сравнить квартиры Bright и Cozy' },
  { en: '/guides/long-stays-in-rawai/', label: 'Аренда на месяц' },
].map(({ en, label }) => ({ en, ru: '/ru' + en, label }));

export function languagePair(path: string) {
  const match = localizedPages.find(({ en, ru }) => en === path || ru === path);
  return match && { en: match.en, ru: match.ru };
}

export const publicRoutes = ['/', '/stays/', ...properties.map(property => `/stays/${property.slug}/`), '/book/', '/rates/', '/reviews/', '/explore-phuket/', '/visas/', '/residence/', '/location/', '/gallery/', '/faq/', '/guides/', ...guides.map(guide => `/guides/${guide.slug}/`), ...informationPages.map(page => `/${page.slug}/`), ...localizedPages.map(page => page.ru)];
