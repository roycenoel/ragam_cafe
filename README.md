# The Ragam Cafe: Website

React + Vite single-page site for The Ragam Cafe (White Luxury theme).

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # preview the production build
```

## Editing content

Almost everything lives in **`src/data.js`**:

| What | Where in `data.js` |
|---|---|
| Phone, WhatsApp number, email, address, hours, social links | `CONTACT` |
| Hero image / About image / Events banner | `IMAGES` |
| Hero stats (rating, dishes, guests) | `HERO_STATS` (placeholders) |
| Signature dishes (photo, price, tag) | `SIGNATURE_DISHES` |
| Full menu (Starters, Main Course, Beverages, Desserts) | `MENU` |
| Offers | `OFFERS` |
| Gallery photos + categories | `GALLERY` |
| Customer reviews | `REVIEWS` (sample text from the mockup) |
| Reservation time slots | `TIME_SLOTS` |

Photos currently load from Unsplash as stand-ins. To use the cafe's own photos, drop them in `public/images/`
and reference them as `/images/your-photo.jpg`.

Colours are defined as CSS variables at the top of `src/index.css`.

## Sections

Navbar · Hero · Specialities + Table reservation · Signature dishes · Interactive menu (tabs + veg filter) ·
Special offers · About / Our story · Gallery (filters + lightbox) · Google reviews carousel ·
Events & celebrations enquiry · Location (Google Maps) · Footer · Floating WhatsApp button

Reservation and event forms send a pre-filled WhatsApp message to `CONTACT.whatsapp`.
