export const cultureCategories = [
  { id: 'ethiopian', name: 'Ethiopian', image: 'https://picsum.photos/seed/ethiopian-food/200/200' },
  { id: 'nigerian', name: 'Nigerian', image: 'https://picsum.photos/seed/nigerian-food/200/200' },
  { id: 'indian', name: 'Indian', image: 'https://picsum.photos/seed/indian-food/200/200' },
  { id: 'chinese', name: 'Chinese', image: 'https://picsum.photos/seed/chinese-food/200/200' },
  { id: 'mexican', name: 'Mexican', image: 'https://picsum.photos/seed/mexican-food/200/200' },
  { id: 'vietnamese', name: 'Vietnamese', image: 'https://picsum.photos/seed/vietnamese-food/200/200' },
];

export const quickPickups = [
  {
    id: 'habesha-market',
    name: 'Habesha Market',
    readyIn: 'Ready in 45 mins',
    slotsLeft: 4,
    image: 'https://picsum.photos/seed/habesha-market/300/300',
  },
  {
    id: 'green-grocer',
    name: 'Green Grocer Co-op',
    readyIn: 'Ready in 30 mins',
    slotsLeft: 2,
    image: 'https://picsum.photos/seed/green-grocer/300/300',
  },
  {
    id: 'lantern-foods',
    name: 'Lantern Foods',
    readyIn: 'Ready in 1 hr',
    slotsLeft: 6,
    image: 'https://picsum.photos/seed/lantern-foods/300/300',
  },
];

export const featuredMarket = {
  id: 'saffron-spice-house',
  name: 'Saffron & Spice House',
  tag: 'Top Rated',
  cuisine: 'South Asian',
  distance: '0.8 miles away',
  image: 'https://picsum.photos/seed/saffron-spice/800/500',
};

export const nearbyMarkets = [
  {
    id: 'la-esperanza',
    name: 'La Esperanza',
    cuisine: 'Mexican',
    distance: '1.4 mi',
    rating: 4.9,
    image: 'https://picsum.photos/seed/la-esperanza/400/400',
  },
  {
    id: 'olive-vine',
    name: 'Olive & Vine',
    cuisine: 'Med',
    distance: '2.1 mi',
    rating: 4.7,
    image: 'https://picsum.photos/seed/olive-vine/400/400',
  },
  {
    id: 'canton-pantry',
    name: 'Canton Pantry',
    cuisine: 'Chinese',
    distance: '1.9 mi',
    rating: 4.8,
    image: 'https://picsum.photos/seed/canton-pantry/400/400',
  },
  {
    id: 'lagos-corner',
    name: 'Lagos Corner Store',
    cuisine: 'Nigerian',
    distance: '2.6 mi',
    rating: 4.6,
    image: 'https://picsum.photos/seed/lagos-corner/400/400',
  },
];

// Default cart — matches the Checkout screenshots exactly
export const initialCartItems = [
  {
    id: 'fresh-cilantro',
    name: 'Fresh Cilantro',
    qty: '2 Bunches',
    price: 2.50,
    image: 'https://picsum.photos/seed/cilantro/200/200',
  },
  {
    id: 'whole-turmeric',
    name: 'Whole Turmeric',
    qty: '250g',
    price: 4.75,
    image: 'https://picsum.photos/seed/turmeric/200/200',
  },
  {
    id: 'thai-chilies',
    name: 'Thai Chilies',
    qty: '1 Pack',
    price: 3.20,
    image: 'https://picsum.photos/seed/thai-chilies/200/200',
  },
];

export const pickupTimes = [
  { id: 't1', label: 'Today', time: '11:00 AM', duration: '1h slot' },
  { id: 't2', label: 'Today', time: '12:00 PM', duration: '1h slot' },
  { id: 't3', label: 'Today', time: '01:00 PM', duration: '1h slot' },
  { id: 't4', label: 'Today', time: '02:00 PM', duration: '1h slot' },
];

export const pickupLocation = {
  name: 'Bazzar Central',
  address: '123 Spice Lane, Old District',
  mapImage: 'https://picsum.photos/seed/pickup-map/800/500',
};

export const paymentMethod = {
  type: 'Apple Pay',
  last4: '4242',
};
