// All site content lives here — edit this file to update menu, prices, contact details, etc.

const img = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const CONTACT = {
  phone: '+91 80738 79939',
  whatsapp: '918073879939', // country code + number, no "+" or spaces
  email: 'hello@theragamcafe.com',
  address: 'The Ragam Cafe, Bangalore, Karnataka',
  mapsQuery: 'The Ragam Cafe Bangalore',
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
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
]

export const IMAGES = {
  hero: img('1600891964599-f61ba0e24092', 1600),
  interior: img('1554118811-1e0d58224f24', 1200),
  events: img('1530103862676-de8c9debad1d', 1200),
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
    { name: 'Paneer Tikka', desc: 'Tandoor-grilled cottage cheese, mint chutney', price: 239, veg: true },
    { name: 'Chicken 65', desc: 'Crispy, fiery South Indian classic', price: 259, veg: false },
    { name: 'Medu Vada (2 pcs)', desc: 'Crisp lentil doughnuts, sambar & chutney', price: 89, veg: true },
    { name: 'Gobi Manchurian', desc: 'Indo-Chinese cauliflower, spring onion', price: 199, veg: true },
    { name: 'Grilled Chicken Wings', desc: 'Peri-peri glaze, garlic dip', price: 279, veg: false },
    { name: 'Loaded Nachos', desc: 'Cheese sauce, salsa, jalapeños, sour cream', price: 219, veg: true },
  ],
  'Main Course': [
    { name: 'Ragam Chicken Biryani', desc: 'Dum-cooked, served with raita & salan', price: 289, veg: false },
    { name: 'Veg Dum Biryani', desc: 'Seasonal vegetables, saffron, fried onions', price: 229, veg: true },
    { name: 'Ghee Roast Masala Dosa', desc: 'Sambar & three chutneys', price: 149, veg: true },
    { name: 'Butter Chicken & Naan', desc: 'Creamy tomato gravy, butter naan', price: 349, veg: false },
    { name: 'Penne Arrabbiata', desc: 'Spicy tomato sauce, parmesan', price: 259, veg: true },
    { name: 'Classic Club Sandwich', desc: 'Triple-decker, fries & coleslaw', price: 229, veg: false },
  ],
  Beverages: [
    { name: 'Filter Coffee', desc: 'Traditional South Indian decoction', price: 69, veg: true },
    { name: 'Cappuccino', desc: 'Double shot, velvety foam', price: 149, veg: true },
    { name: 'Iced Caramel Latte', desc: 'Espresso, milk, house caramel', price: 189, veg: true },
    { name: 'Masala Chai', desc: 'Ginger, cardamom, slow-brewed', price: 59, veg: true },
    { name: 'Oreo Thick Shake', desc: 'Cookies, vanilla ice cream, chocolate', price: 199, veg: true },
    { name: 'Fresh Lime Soda', desc: 'Sweet, salted or mixed', price: 89, veg: true },
  ],
  Desserts: [
    { name: 'Chocolate Lava Brownie', desc: 'With vanilla ice cream', price: 179, veg: true },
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
