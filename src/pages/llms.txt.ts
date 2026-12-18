import type { APIRoute } from 'astro';
import { properties } from '../data/properties';
import { localizedPages } from '../lib/routes';
import { guides } from '../data/guides';
import { site as propertySite } from '../data/site';

export const GET: APIRoute = ({ site }) => new Response(`# The Title V

> Direct bookings for weekly and monthly stays at The Title V (The Title Rawai Phase 5) in Rawai, Phuket, Thailand. Choose Bright or Cozy, two adjacent one-bedroom apartments, or book both together. The minimum stay is seven nights.

The apartments have separate entrances with no internal connecting door. Each has one queen bed and one sofa bed. Each apartment sleeps up to two adults and two children aged 14 or under. Guests aged 15 and older count as adults.

## Apartments

- [The Title V in Rawai](${new URL('/', site).href}): Apartments near the Rawai waterfront with shared pools and a local welcome.
- [Compare apartments](${new URL('/stays/', site).href}): Choose one apartment or the adjacent pair.
${properties.map(property => `- [${property.name}](${new URL(`/stays/${property.slug}/`, site).href}): ${property.areaSqm} square metres for up to ${property.capacityLabel}. ${property.summary}`).join('\n')}
- [Apartment and residence photos](${new URL('/gallery/', site).href}): Compare the bedrooms, living spaces, balconies and shared facilities.

## Booking and pricing

- [Availability and estimate calculator](${new URL('/book/', site).href}): Check the last calendar update. Treat data over an hour old as unverified. An enquiry does not reserve dates.
- [Rates and fees](${new URL('/rates/', site).href}): Find the seasonal rate for each occupied night. The base rate covers two guests per apartment. Each additional child costs THB 300 per night.
  Accommodation discounts are 10% for 7–27 nights and 20% from 28 nights. Only one discount applies. Estimates for 7–180 nights include extra guest charges and cleaning at THB 1,500 per apartment per stay.
  A separate refundable deposit per booking is THB 10,000 up to 30 nights or THB 20,000 from 31 nights. Metered water at THB 55/m³ and electricity at THB 6/kWh are separate.
- [Booking details](${new URL('/booking-terms/', site).href}): Our booking team confirms availability, the final offer, payment and cancellation terms. No payment is taken here.
- [Contact the booking team](${new URL('/contact/', site).href}): Send a direct enquiry via WhatsApp at ${propertySite.whatsappDisplay}.
- [Arrival and house rules](${new URL('/faq/', site).href}): A local agent handles handover. Check in from 15:00 and check out by 12:00, Phuket time. Early arrival and late departure depend on availability and may cost extra. No pets or smoking. Keep noise low and follow condominium rules.

## Residence and location

The apartments are near Rawai waterfront. For a swimming beach, plan a separate trip to Nai Harn or Ya Nui, subject to local conditions.

- [The residence](${new URL('/residence/', site).href}): Shared pools, gardens, gym, sauna/steam room, coworking, children's facilities and parking.
- [Map and nearby places](${new URL('/location/', site).href}): The Title V (Rawai-Phuket), 555 Wiset Road, Rawai, Phuket 83130. Use the Title V map pin; other phases have similar names.

## Local guides and rental comparisons

Only Bright and Cozy at The Title V in Rawai are available through this site. The guides also compare other residences and neighbourhoods.

- [Rawai guide directory](${new URL('/guides/', site).href}): Browse local transport, food, family stays and rental comparisons.
${guides.map(guide => `- [${guide.title}](${new URL(`/guides/${guide.slug}/`, site).href}): ${guide.summary}`).join('\n')}

## На русском языке

${localizedPages.map(page => `- [${page.label}](${new URL(page.ru, site).href})`).join('\n')}

## Practical information

- [Guest reviews](${new URL('/reviews/', site).href}): Dated Airbnb ratings for each individual apartment and selected guest excerpts. Follow source links for the full reviews.
- [Explore Phuket island map](${new URL('/explore-phuket/', site).href})
- [Thailand visas by passport](${new URL('/visas/', site).href})
- [Local welcome](${new URL('/about/', site).href})
- [Privacy](${new URL('/privacy/', site).href})
- [Sitemap](${new URL('/sitemap.xml', site).href})
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
