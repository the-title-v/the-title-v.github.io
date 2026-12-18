export const site = {
  name: 'The Title V',
  tagline: 'Your place in Rawai',
  whatsapp: '79139098949',
  whatsappDisplay: '+7 913 909 8949',
  location: 'Rawai, Phuket, Thailand',
  description: 'Two one-bedroom apartments at The Title V in Rawai, Phuket. Tropical pools, your own kitchen and a local welcome. Stay a week or longer.',
};
export const whatsappUrl = `https://wa.me/${site.whatsapp}`;
export const navigation = [
  { label: 'Apartments', href: '/stays/' },
  { label: 'The residence', href: '/residence/' },
  { label: 'Location', href: '/location/' },
  { label: 'Local guides', href: '/guides/' },
  { label: 'Reviews', href: '/reviews/' },
  { label: 'Rates', href: '/rates/' },
  { label: 'Contact us', href: '/contact/' },
];
export const faqs = [
  { question: 'How do I book direct?', answer: 'Choose Bright, Cozy or both apartments at The Title V, enter your dates and send the prepared WhatsApp enquiry. Our team confirms availability, your final price, payment schedule and cancellation terms in writing before you pay. Sending an enquiry does not hold dates or confirm a reservation.' },
  { question: 'What is the minimum stay?', answer: 'Seven nights. Stay 7–27 nights for 10% off accommodation, or 28 nights or more for 20% off. The calculator applies the discount automatically.' },
  { question: 'What is included in the stay estimate?', answer: 'Accommodation for two guests per apartment, the applicable weekly or monthly accommodation discount, cleaning and any extra-child charges. Cleaning is ฿1,500 per apartment per stay, or ฿3,000 for both. Cleaning and extra-child charges are not discounted. Metered electricity, water and the refundable security deposit are separate.' },
  { question: 'Why do the monthly discount and deposit use different night counts?', answer: 'The 20% monthly accommodation discount starts at 28 nights. The refundable security deposit increases from ฿10,000 to ฿20,000 at 31 nights. A stay of 28, 29 or 30 nights receives the monthly accommodation discount with the ฿10,000 deposit.' },
  { question: 'Which Title residence is this?', answer: 'Bright and Cozy are at The Title V in Rawai, Phuket, also known as The Title Rawai Phase 5. This site offers those two apartments and the option to book both together. Check the map and confirm the exact arrival destination with our team because several Title residences have similar names.' },
  { question: 'Who meets us on arrival?', answer: 'Our local agent welcomes you, hands over the keys and shows you around. Send us your arrival time beforehand.' },
  { question: 'How many people can stay?', answer: 'Each apartment sleeps up to 2 adults and 2 children aged 14 or under, in a queen bed and sofa bed. Book both for up to 4 adults and 4 children, keeping the same limit in each apartment. Guests aged 15+ count as adults.' },
  { question: 'Are children included in the price?', answer: 'Two guests are included per apartment. Each additional child costs ฿300 per night.' },
  { question: 'What else do I pay?', answer: 'Cleaning is ฿1,500 per apartment, included in the estimate. Electricity (฿6/kWh) and water (฿55/m³) are charged by use. A refundable deposit is paid separately.' },
  { question: 'How much is the deposit?', answer: '฿10,000 per booking for up to 30 nights; ฿20,000 for 31 nights or more. The same deposit applies when booking both apartments. It is separate from the stay price. We agree on payment and return details before you book.' },
  { question: 'When can we check in and out?', answer: 'Check-in is from 3 pm; check-out is by noon, Phuket time. Ask about earlier arrival or later departure — availability and extra charges may apply.' },
  { question: 'What are the house rules?', answer: 'No pets or smoking. Keep noise low, respect your neighbours and follow the residence’s rules.' },
  { question: 'Is the calendar up to date?', answer: 'It uses updates from Airbnb, with the last successful update shown beside it. Our team confirms your dates before booking.' },
  { question: 'Do the two apartments connect?', answer: 'They are next door, each with its own entrance, kitchen and bathroom. There is no internal connecting door.' },
  { question: 'Can we swim at Rawai Beach?', answer: 'Rawai is best for waterfront walks, seafood and island boats. Head to Nai Harn or Ya Nui for a beach day, and follow the swimming flags.' },
  { question: 'How fast is the Wi-Fi?', answer: 'Both apartments have 100 Mbps internet, a desk and Ethernet. The original Cozy speed test shows 97.7 Mbps download. Ask for a fresh test if you need it for work.' },
];

const rentalChoices = {
  Bright: 'апартаменты Bright',
  Cozy: 'апартаменты Cozy',
  both: 'две соседние квартиры Bright и Cozy',
  monthly: 'квартиру на месяц',
};

export function russianEnquiryUrl(choice?: keyof typeof rentalChoices): string {
  const stay = choice ? rentalChoices[choice] : 'апартаменты';
  const url = new URL(whatsappUrl);
  url.searchParams.set('text', `Здравствуйте! Хотим снять ${stay} в The Title V в районе Раваи. Подскажите, пожалуйста, свободные даты и стоимость.`);
  return url.href;
}
