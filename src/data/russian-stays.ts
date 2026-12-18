import { images, propertyBySlug } from './properties';
import { PRICING_POLICY } from '../lib/pricing';

export const russianApartments = [
  {
    name: 'Bright',
    property: propertyBySlug('bright-1br-rawai-beach')!,
    livingAlt: 'Гостиная Bright с кремовым диваном и выходом на балкон',
    detail: 'В гостиной много света, у окна стоит кремовый диван. На балконе с видом на зелень — два деревянных стула и небольшой столик.',
    rooms: [
      { image: images.brightBedroom, alt: 'Двуспальная кровать с полосатыми подушками в спальне Bright' },
      { image: images.brightKitchen, alt: 'Кухня Bright с деревянными шкафами, плитой и холодильником' },
    ],
  },
  {
    name: 'Cozy',
    property: propertyBySlug('cozy-1br-rawai-beach')!,
    livingAlt: 'Гостиная Cozy с серым диваном и раздвижными дверями в спальню',
    detail: 'Спальню от гостиной отделяют раздвижные двери со шторами. На кухне есть кофемашина для эспрессо, на балконе — круглый столик на двоих.',
    rooms: [
      { image: images.cozyBedroom, alt: 'Спальня Cozy с двуспальной кроватью и шкафом' },
      { image: images.cozyKitchen, alt: 'Кухня Cozy с электрической плитой, микроволновкой и посудой' },
    ],
  },
] as const;

export const apartmentPair = propertyBySlug('two-adjacent-apartments-title-v-rawai')!;

const baht = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: PRICING_POLICY.currency,
  maximumFractionDigits: 0,
});
export const formatBaht = (value: number) => baht.format(value);
