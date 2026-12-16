// All site content lives here — edit this file to update menu, prices, contact details, etc.

const img = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const CONTACT = {
  phone: '+91 80738 79939',
  whatsapp: '918073879939', // country code + number, no "+" or spaces
  email: 'hello@theragamcafe.com',
  address: 'The Ragam Cafe, Sahakara Nagar, Bangalore, Karnataka',
  mapsQuery: 'The Ragam Cafe Sahakara Nagar Bangalore',
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 11:00 PM' },
    { days: 'Saturday – Sunday', time: '7:30 AM – 11:30 PM' },
  ],
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
  },
  googleReviews: 'https://www.google.com/maps/search/?api=1&query=The+Ragam+Cafe+Bangalore',
}

export const whatsappLink = (text) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'on-this-week', label: 'On this week' },
  { id: 'menu', label: 'Food' },
  { id: 'events', label: 'Celebrations' },
  { id: 'videos', label: 'Videos' },
  { id: 'guests', label: 'Guests' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
]

export const IMAGES = {
  hero: img('1559561724-732dbca7be1e', 1200),
  interior: img('1554118811-1e0d58224f24', 1200),
  events: img('1530103862676-de8c9debad1d', 1200),
}

export const HERO_SCREENING = {
  title: 'Sahakara Nagar · Video Screening',
  videoUrl: '', // optional MP4/WebM path e.g. '/cafe-screening.mp4'
  embedUrl: '', // optional YouTube embed URL
  scenes: [
    {
      src: img('1559561724-732dbca7be1e', 1200),
      alt: 'Traditional Indian vegetarian thali with biryani, paneer curry, dal, raita, rotis and gulab jamun',
      caption: 'Pure Veg Feast · Freshly Prepared',
    },
    {
      src: img('1668236543090-82eba5ee5976', 1200),
      alt: 'Crisp golden ghee roast masala dosa served with sambar, chutneys and kesari',
      caption: 'South Indian Classics',
    },
    {
      src: img('1599487488170-d11ec9c172f0', 1200),
      alt: 'Char-grilled paneer tikka skewers at The Ragam Cafe Sahakara Nagar',
      caption: 'The Ragam Cafe · Sahakara Nagar',
    },
  ],
}

// Placeholder figures — replace with the cafe's real numbers
export const HERO_STATS = [
  { value: '4.8★', label: 'Google Rating' },
  { value: '80+', label: 'Dishes' },
  { value: '10k+', label: 'Happy Guests' },
]

export const SPECIALITIES = [
  { title: 'South Indian Delights', icon: 'Soup', image: img('1589301760014-d929f3979dbc', 600) },
  { title: 'Continental Bites', icon: 'UtensilsCrossed', image: img('1621996346565-e3dbc646d9a9', 600) },
  { title: 'Special Beverages', icon: 'Coffee', image: img('1534778101976-62847782c213', 600) },
  { title: 'Desserts', icon: 'CakeSlice', image: img('1624353365286-3f8d62daad51', 600) },
]

export const SIGNATURE_DISHES = [
  { name: 'Ragam Chicken Biryani', desc: 'Fragrant basmati, slow-cooked dum style with tender chicken and house spices.', price: 289, tag: 'Bestseller', veg: false, image: img('1563379091339-03b21ab4a4f8', 700) },
  { name: 'Ghee Roast Masala Dosa', desc: 'Crisp golden dosa with spiced potato, served with sambar and three chutneys.', price: 149, tag: "Chef's Pick", veg: true, image: img('1668236543090-82eba5ee5976', 700) },
  { name: 'Paneer Tikka Skewers', desc: 'Char-grilled cottage cheese marinated in yoghurt, kashmiri chilli and spices.', price: 239, tag: 'Popular', veg: true, image: img('1599487488170-d11ec9c172f0', 700) },
  { name: 'Butter Chicken', desc: 'Smoky tandoori chicken simmered in a rich, velvety tomato-butter gravy.', price: 319, tag: 'Must Try', veg: false, image: img('1603894584373-5ac82b2ae398', 700) },
  { name: 'Penne Arrabbiata', desc: 'Penne tossed in a fiery tomato-garlic sauce, finished with parmesan.', price: 259, tag: 'Continental', veg: true, image: img('1621996346565-e3dbc646d9a9', 700) },
  { name: 'Chocolate Lava Brownie', desc: 'Warm fudgy brownie with vanilla ice cream and hot chocolate sauce.', price: 179, tag: 'Sweet Spot', veg: true, image: img('1624353365286-3f8d62daad51', 700) },
]

export const MENU = {
  Starters: [
    { name: 'Paneer Tikka', desc: 'Tandoor-grilled cottage cheese, mint chutney', price: 239, veg: true, popular: true, image: img('1599487488170-d11ec9c172f0', 600) },
    { name: 'Chicken 65', desc: 'Crispy, fiery South Indian classic', price: 259, veg: false },
    { name: 'Medu Vada (2 pcs)', desc: 'Crisp lentil doughnuts, sambar & chutney', price: 89, veg: true, image: img('1630383249896-424e482df921', 600) },
    { name: 'Gobi Manchurian', desc: 'Indo-Chinese cauliflower, spring onion', price: 199, veg: true },
    { name: 'Grilled Chicken Wings', desc: 'Peri-peri glaze, garlic dip', price: 279, veg: false },
    { name: 'Loaded Nachos', desc: 'Cheese sauce, salsa, jalapeños, sour cream', price: 219, veg: true, popular: true, image: img('1555396273-367ea4eb4db5', 600) },
  ],
  'Main Course': [
    { name: 'Ragam Chicken Biryani', desc: 'Dum-cooked, served with raita & salan', price: 289, veg: false, popular: true, image: img('1563379091339-03b21ab4a4f8', 600) },
    { name: 'Veg Dum Biryani', desc: 'Seasonal vegetables, saffron, fried onions', price: 229, veg: true, image: img('1563379091339-03b21ab4a4f8', 600) },
    { name: 'Ghee Roast Masala Dosa', desc: 'Sambar & three chutneys', price: 149, veg: true, popular: true, image: img('1668236543090-82eba5ee5976', 600) },
    { name: 'Butter Chicken & Naan', desc: 'Creamy tomato gravy, butter naan', price: 349, veg: false, image: img('1603894584373-5ac82b2ae398', 600) },
    { name: 'Penne Arrabbiata', desc: 'Spicy tomato sauce, parmesan', price: 259, veg: true, popular: true, image: img('1621996346565-e3dbc646d9a9', 600) },
    { name: 'Classic Club Sandwich', desc: 'Triple-decker, fries & coleslaw', price: 229, veg: false },
  ],
  Beverages: [
    { name: 'Filter Coffee', desc: 'Traditional South Indian decoction', price: 69, veg: true, popular: true, image: img('1534778101976-62847782c213', 600) },
    { name: 'Cappuccino', desc: 'Double shot, velvety foam', price: 149, veg: true },
    { name: 'Iced Caramel Latte', desc: 'Espresso, milk, house caramel', price: 189, veg: true },
    { name: 'Masala Chai', desc: 'Ginger, cardamom, slow-brewed', price: 59, veg: true },
    { name: 'Oreo Thick Shake', desc: 'Cookies, vanilla ice cream, chocolate', price: 199, veg: true, image: img('1572490122747-3968b75cc699', 600) },
    { name: 'Fresh Lime Soda', desc: 'Sweet, salted or mixed', price: 89, veg: true },
  ],
  Desserts: [
    { name: 'Chocolate Lava Brownie', desc: 'With vanilla ice cream', price: 179, veg: true, popular: true, image: img('1624353365286-3f8d62daad51', 600) },
    { name: 'Gulab Jamun (2 pcs)', desc: 'Warm, soaked in rose syrup', price: 99, veg: true },
    { name: 'Caramel Sundae', desc: 'Three scoops, nuts, caramel drizzle', price: 199, veg: true },
    { name: 'Rava Kesari', desc: 'Semolina, ghee, saffron, cashews', price: 89, veg: true },
    { name: 'Classic Cheesecake', desc: 'Baked New York style, berry compote', price: 229, veg: true },
    { name: 'Pancake Stack', desc: 'Maple syrup, butter, berries', price: 189, veg: true },
  ],
}

export const OFFERS = [
  { title: 'Happy Hours', time: 'Mon – Fri · 3 PM – 6 PM', desc: 'Flat 20% off on all beverages and shakes. The perfect afternoon pick-me-up.', badge: '20% OFF', icon: 'Clock' },
  { title: 'Weekend Brunch', time: 'Sat & Sun · 8 AM – 12 PM', desc: 'Unlimited filter coffee with any South Indian breakfast platter.', badge: 'FREE REFILLS', icon: 'Sun' },
  { title: 'Combo Delight', time: 'All Day · Every Day', desc: 'Any biryani + beverage + dessert for one special price.', badge: '₹399 ONLY', icon: 'Gift' },
]

export const FEATURES = [
  { label: 'Delicious Food', icon: 'ChefHat' },
  { label: 'Premium Coffee', icon: 'Coffee' },
  { label: 'Cozy Ambience', icon: 'Users' },
  { label: 'Memorable Moments', icon: 'Heart' },
]

export const GALLERY = [
  { src: img('1534778101976-62847782c213', 900), alt: 'Latte art', category: 'Food' },
  { src: img('1621996346565-e3dbc646d9a9', 900), alt: 'Penne pasta', category: 'Food' },
  { src: img('1554118811-1e0d58224f24', 900), alt: 'Cafe interior', category: 'Interiors' },
  { src: img('1624353365286-3f8d62daad51', 900), alt: 'Chocolate brownie', category: 'Food' },
  { src: img('1572490122747-3968b75cc699', 900), alt: 'Milkshake', category: 'Food' },
  { src: img('1563379091339-03b21ab4a4f8', 900), alt: 'Biryani', category: 'Food' },
  { src: img('1517248135467-4c7edcad34c4', 900), alt: 'Dining area', category: 'Interiors' },
  { src: img('1495474472287-4d71bcdd2085', 900), alt: 'Friends sharing coffee', category: 'Experiences' },
  { src: img('1600891964599-f61ba0e24092', 900), alt: 'Table spread', category: 'Experiences' },
  { src: img('1555396273-367ea4eb4db5', 900), alt: 'Cafe seating', category: 'Interiors' },
  { src: img('1630383249896-424e482df921', 900), alt: 'South Indian breakfast', category: 'Food' },
  { src: img('1530103862676-de8c9debad1d', 900), alt: 'Birthday celebration', category: 'Experiences' },
]

// Sample reviews from the design mockup — replace with real Google reviews
export const REVIEWS = [
  { name: 'Sneha R.', rating: 5, text: 'Amazing food and great ambience! A must visit in town. The biryani is easily the best I have had in Bangalore.', when: '2 weeks ago' },
  { name: 'Arjun M.', rating: 5, text: 'Perfect place for family and friends. Loved the coffee! Staff were warm and attentive throughout.', when: '1 month ago' },
  { name: 'Priya S.', rating: 4.5, text: 'Superb experience. The taste is truly exceptional! The ghee roast dosa is a must-try.', when: '3 weeks ago' },
  { name: 'Rahul K.', rating: 5, text: 'Celebrated my parents’ anniversary here. They decorated the table beautifully. Highly recommend!', when: '1 month ago' },
  { name: 'Ananya P.', rating: 5, text: 'Cozy corner for working with a great cappuccino. The lava brownie is dangerous — in a good way.', when: '5 days ago' },
  { name: 'Vikram T.', rating: 4.5, text: 'Great value combos and quick service. The paneer tikka was smoky and perfectly spiced.', when: '2 months ago' },
]

export const EVENTS = [
  { title: 'Birthday Parties', desc: 'Decorations, custom cakes and a reserved space for your celebration.', icon: 'PartyPopper' },
  { title: 'Group Bookings', desc: 'Tailored set menus for teams, families and groups of 10 – 60 guests.', icon: 'Users' },
  { title: 'Corporate Meetups', desc: 'Private seating, Wi-Fi, and coffee service for your offsites.', icon: 'Briefcase' },
  { title: 'Anniversaries', desc: 'Candle-lit tables and a special dessert on the house.', icon: 'Heart' },
]

export const TIME_SLOTS = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
  '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM',
]

export const WEEK_FILTERS = ['All sessions', 'Hindi Jam', 'Acoustic', 'Indie & Kannada']

export function buildCalendarDays(count = 10) {
  const base = new Date()
  base.setHours(0, 0, 0, 0)
  return Array.from({ length: count }, (_, offset) => {
    const d = new Date(base)
    d.setDate(base.getDate() + offset)
    const dayNum = d.getDate()
    const month = d.toLocaleDateString('en-US', { month: 'short' })
    const weekday = d.toLocaleDateString('en-US', { weekday: 'short' })
    const topLabel = offset === 0 ? 'Tonight' : offset === 1 ? 'Tomorrow' : weekday
    const fullLabel = offset === 0 ? 'Tonight' : offset === 1 ? 'Tomorrow' : `${weekday}, ${dayNum} ${month}`
    const ctaLabel = offset === 0 ? 'tonight' : offset === 1 ? 'tomorrow' : `on ${weekday}`
    return { offset, date: d, topLabel, dayNum, month, weekday, fullLabel, ctaLabel }
  })
}

function parseShowDate(dayOffset, timeStr) {
  const m = timeStr.match(/^(\d{1,2}):(\d{2})(am|pm)$/i)
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + dayOffset)
  if (!m) return d
  let h = Number(m[1]) % 12
  if (m[3].toLowerCase() === 'pm') h += 12
  d.setHours(h, Number(m[2]), 0, 0)
  return d
}

export function getNextUpcomingShow(now = new Date()) {
  const upcoming = WEEK_SHOWS
    .map((show) => ({ show, startAt: parseShowDate(show.dayOffset, show.time) }))
    .filter(({ startAt }) => startAt > now)
    .sort((a, b) => a.startAt - b.startAt)[0]

  if (!upcoming) return null
  const diffMins = Math.max(1, Math.round((upcoming.startAt - now) / 60000))
  const hours = Math.floor(diffMins / 60)
  const mins = diffMins % 60
  const countdown = hours >= 24
    ? `in ${Math.floor(hours / 24)}d ${hours % 24}h`
    : hours > 0
      ? `in ${hours}h ${mins}m`
      : `in ${mins}m`
  const dayLabel = upcoming.show.dayOffset === 0 ? 'Tonight' : upcoming.show.dayOffset === 1 ? 'Tomorrow' : upcoming.startAt.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })
  return { ...upcoming, countdown, dayLabel }
}

// dayOffset: 0 = Tonight, 1 = Tomorrow, ..., 9 = 9 days from today
export const WEEK_SHOWS = [
  {
    id: 'tue-hindi-jam',
    dayOffset: 0,
    time: '6:00pm',
    title: 'The Ragam Cafe Tuesday Hindi Jamming',
    category: 'Hindi Jam',
    details: 'Sahakara Nagar, Bengaluru. Hindi, live from 6:15pm to 7:15pm.',
    foodNote: 'Pre-order dinner — on your table at 6:15pm',
    price: 299,
    status: 'Filling fast',
    booked: 54,
    image: img('1517248135467-4c7edcad34c4', 700),
  },
  {
    id: 'wed-acoustic-1',
    dayOffset: 1,
    time: '6:00pm',
    title: 'Midweek Acoustic & Sufi Session',
    category: 'Acoustic',
    details: 'Sahakara Nagar, Bengaluru. Acoustic & Sufi, live from 6:15pm to 7:15pm.',
    foodNote: 'Pre-order dinner — on your table at 6:15pm',
    price: 299,
    status: 'Filling fast',
    booked: 42,
    image: img('1554118811-1e0d58224f24', 700),
  },
  {
    id: 'wed-hindi-2',
    dayOffset: 1,
    time: '8:15pm',
    title: 'Late Evening Bollywood Unplugged',
    category: 'Hindi Jam',
    details: 'Sahakara Nagar, Bengaluru. Hindi unplugged, live from 8:30pm to 9:30pm.',
    foodNote: 'Pre-order starters & shakes — served at 8:30pm',
    price: 349,
    status: 'Few seats left',
    booked: 61,
    image: img('1530103862676-de8c9debad1d', 700),
  },
  {
    id: 'thu-kannada',
    dayOffset: 2,
    time: '7:00pm',
    title: 'Bengaluru Indie & Kannada Jam Night',
    category: 'Indie & Kannada',
    details: 'Sahakara Nagar, Bengaluru. Kannada & Indie, live from 7:15pm to 8:15pm.',
    foodNote: 'Pre-order dinner — on your table at 7:15pm',
    price: 299,
    status: 'Seats available',
    booked: 38,
    image: img('1495474472287-4d71bcdd2085', 700),
  },
  {
    id: 'fri-hindi',
    dayOffset: 3,
    time: '6:30pm',
    title: 'Friday Retro Hindi Sing-Along',
    category: 'Hindi Jam',
    details: 'Sahakara Nagar, Bengaluru. Retro Hindi, live from 6:45pm to 7:45pm.',
    foodNote: 'Pre-order dinner — on your table at 6:45pm',
    price: 349,
    status: 'Filling fast',
    booked: 67,
    image: img('1600891964599-f61ba0e24092', 700),
  },
  {
    id: 'fri-acoustic',
    dayOffset: 3,
    time: '8:45pm',
    title: 'Candlelight Guitar & Percussion Night',
    category: 'Acoustic',
    details: 'Sahakara Nagar, Bengaluru. Acoustic fusion, live from 9:00pm to 10:00pm.',
    foodNote: 'Pre-order dinner — on your table at 9:00pm',
    price: 399,
    status: 'Few seats left',
    booked: 72,
    image: img('1555396273-367ea4eb4db5', 700),
  },
  {
    id: 'sat-morning-indie',
    dayOffset: 4,
    time: '5:30pm',
    title: 'Saturday Sunset Acoustic Jam',
    category: 'Acoustic',
    details: 'Sahakara Nagar, Bengaluru. English & Hindi acoustic, live from 5:45pm to 6:45pm.',
    foodNote: 'Pre-order filter coffee & snacks — at 5:45pm',
    price: 349,
    status: 'Filling fast',
    booked: 59,
    image: img('1534778101976-62847782c213', 700),
  },
  {
    id: 'sat-night-hindi',
    dayOffset: 4,
    time: '8:00pm',
    title: 'Saturday House Jam & Open Mic',
    category: 'Hindi Jam',
    details: 'Sahakara Nagar, Bengaluru. Hindi classics, live from 8:15pm to 9:15pm.',
    foodNote: 'Pre-order dinner — on your table at 8:15pm',
    price: 399,
    status: 'Almost full',
    booked: 78,
    image: img('1517248135467-4c7edcad34c4', 700),
  },
  {
    id: 'sun-brunch-jam',
    dayOffset: 5,
    time: '11:00am',
    title: 'Sunday Brunch Live Acoustic Ragas',
    category: 'Indie & Kannada',
    details: 'Sahakara Nagar, Bengaluru. Classical fusion, live from 11:15am to 12:15pm.',
    foodNote: 'Pre-order South Indian brunch — served at 11:15am',
    price: 299,
    status: 'Filling fast',
    booked: 51,
    image: img('1630383249896-424e482df921', 700),
  },
  {
    id: 'sun-evening-jam',
    dayOffset: 5,
    time: '6:30pm',
    title: 'Sunday Evening Hindi Unplugged',
    category: 'Hindi Jam',
    details: 'Sahakara Nagar, Bengaluru. Hindi unplugged, live from 6:45pm to 7:45pm.',
    foodNote: 'Pre-order dinner — on your table at 6:45pm',
    price: 349,
    status: 'Filling fast',
    booked: 64,
    image: img('1554118811-1e0d58224f24', 700),
  },
  {
    id: 'mon-acoustic',
    dayOffset: 6,
    time: '6:30pm',
    title: 'Monday Mellow Guitar Sessions',
    category: 'Acoustic',
    details: 'Sahakara Nagar, Bengaluru. Instrumental & vocals, live from 6:45pm to 7:45pm.',
    foodNote: 'Pre-order coffee & bites — served at 6:45pm',
    price: 249,
    status: 'Seats available',
    booked: 29,
    image: img('1495474472287-4d71bcdd2085', 700),
  },
  {
    id: 'tue-next-hindi',
    dayOffset: 7,
    time: '6:00pm',
    title: 'The Ragam Cafe Tuesday Hindi Jamming',
    category: 'Hindi Jam',
    details: 'Sahakara Nagar, Bengaluru. Hindi, live from 6:15pm to 7:15pm.',
    foodNote: 'Pre-order dinner — on your table at 6:15pm',
    price: 299,
    status: 'Seats available',
    booked: 24,
    image: img('1517248135467-4c7edcad34c4', 700),
  },
  {
    id: 'wed-next-indie',
    dayOffset: 8,
    time: '7:00pm',
    title: 'Midweek Indie & Kannada Collective',
    category: 'Indie & Kannada',
    details: 'Sahakara Nagar, Bengaluru. Indie & Kannada, live from 7:15pm to 8:15pm.',
    foodNote: 'Pre-order dinner — on your table at 7:15pm',
    price: 299,
    status: 'Seats available',
    booked: 31,
    image: img('1555396273-367ea4eb4db5', 700),
  },
  {
    id: 'thu-next-acoustic',
    dayOffset: 9,
    time: '7:00pm',
    title: 'Thursday Acoustic Circle',
    category: 'Acoustic',
    details: 'Sahakara Nagar, Bengaluru. Acoustic & Hindi, live from 7:15pm to 8:15pm.',
    foodNote: 'Pre-order dinner — on your table at 7:15pm',
    price: 299,
    status: 'Seats available',
    booked: 22,
    image: img('1530103862676-de8c9debad1d', 700),
  },
]

export const VISIT_OPTIONS = [
  {
    id: 'jam-night',
    icon: 'Music',
    title: 'A jam night',
    desc: 'Seats at a public session. Pre-order your food and it arrives course by course, timed around the band.',
    highlight: 'Tickets from ₹299',
    cta: 'Choose a night',
    target: 'on-this-week',
    primary: true,
  },
  {
    id: 'table-only',
    icon: 'Utensils',
    title: 'A table, no ticket',
    desc: 'The cafe in the quieter hours for lunch, coffee or an early dinner. Book a table and walk in.',
    highlight: 'No ticket, nothing to pay now',
    cta: 'Book a table',
    target: 'reserve',
    primary: false,
  },
  {
    id: 'celebration',
    icon: 'CakeSlice',
    title: 'A celebration',
    desc: 'Birthdays, anniversaries and office evenings. Take a few tables, or reserve our space with live music.',
    highlight: 'By enquiry',
    cta: 'Plan your evening',
    target: 'events',
    primary: false,
  },
]

export const JAM_STEPS = [
  {
    num: '1',
    title: 'Pick a night and your seats',
    desc: 'Choose a style, a date and how many of you are coming. Reserve your seats online and get confirmation straight to your phone.',
  },
  {
    num: '2',
    title: 'Order your food ahead',
    desc: 'Starters, mains and desserts are timed to the session, so nothing has to be ordered once the band is playing.',
  },
  {
    num: '3',
    title: 'Sing along',
    desc: 'An hour of live jamming in Kannada, Hindi or Indie. The musicians take requests from the floor and pull the whole room in.',
  },
  {
    num: '4',
    title: 'Birthdays get a song',
    desc: 'Tell us when you book. Add a cake, and the band plays one for the table when it comes out.',
  },
]

export const CELEBRATION_OCCASIONS = ['Birthday', 'Anniversary', 'Engagement', 'Farewell', 'Promotion', 'Just because']

export const CAKE_OPTIONS = [
  { id: 'choc', name: 'Belgian Chocolate Truffle (500g)', price: 599 },
  { id: 'berry', name: 'Vanilla Berry Cream (500g)', price: 549 },
  { id: 'butterscotch', name: 'Butterscotch Crunch (500g)', price: 529 },
  { id: 'redvelvet', name: 'Classic Red Velvet (500g)', price: 629 },
]

export const VIDEOS = [
  {
    id: 'dum-biryani',
    title: 'Slow-Cooked Dum Biryani Craft',
    category: 'From the Kitchen',
    duration: '0:48',
    desc: 'A closer look at how our chefs layer saffron basmati, hand-ground spices and tender cuts in sealed handis.',
    poster: img('1563379091339-03b21ab4a4f8', 900),
    embedUrl: '',
  },
  {
    id: 'filter-coffee',
    title: 'The Morning Filter Coffee Ritual',
    category: 'Coffee Bar',
    duration: '0:36',
    desc: 'Freshly roasted Chikmagalur beans, slow brass decoction and frothy milk poured the traditional way.',
    poster: img('1534778101976-62847782c213', 900),
    embedUrl: '',
  },
  {
    id: 'celebrations-reel',
    title: 'Evenings & Celebrations at Ragam',
    category: 'Ambience',
    duration: '1:05',
    desc: 'Warm lights, acoustic melodies and shared plates from our weekend gatherings and private parties.',
    poster: img('1554118811-1e0d58224f24', 900),
    embedUrl: '',
  },
]

export const GUESTS = [
  {
    name: 'The Nair & Rao Families',
    occasion: '25th Anniversary Dinner',
    quote: 'The staff decorated our corner table with flowers and surprised us with warm gulab jamun. Truly unforgettable.',
    image: img('1530103862676-de8c9debad1d', 800),
  },
  {
    name: 'Ananya & Friends',
    occasion: 'Weekend Coffee Catch-up',
    quote: 'Our go-to Saturday morning spot for ghee roast dosas, endless cappuccinos and hours of easy conversation.',
    image: img('1495474472287-4d71bcdd2085', 800),
  },
  {
    name: 'Indiranagar Book Club',
    occasion: 'Monthly Meetup · 18 Guests',
    quote: 'Reserved seating, attentive service and a custom starter platter made our monthly gathering effortless.',
    image: img('1555396273-367ea4eb4db5', 800),
  },
  {
    name: 'Karthik & Team',
    occasion: 'Product Launch Lunch',
    quote: 'From smoky paneer tikka to dum biryani, every dish arrived piping hot and won over the whole team.',
    image: img('1599487488170-d11ec9c172f0', 800),
  },
]
