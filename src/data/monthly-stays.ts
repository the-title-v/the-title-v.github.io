import { calculateQuote, type Quote } from '../lib/pricing';

// The same dated examples as the stay budget guide, independent of calendar availability.
export const monthlyExamples = [
  calculateQuote({ propertyId: 'bright-1br-rawai-beach', checkIn: '2027-02-01', checkOut: '2027-03-01', adults: 2 }),
  calculateQuote({ propertyId: 'cozy-1br-rawai-beach', checkIn: '2027-03-01', checkOut: '2027-04-01', adults: 2 }),
];

export function bookingExampleLink(quote: Quote) {
  const { propertyId, checkIn, checkOut, adults, children, currency } = quote;
  const params = new URLSearchParams({
    property: propertyId, checkIn, checkOut, adults: String(adults), children: String(children), currency,
  });
  return `/book/?${params}`;
}
