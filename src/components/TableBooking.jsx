import { useEffect, useMemo, useRef, useState } from 'react'
import { CheckCircle2, Minus, Plus } from 'lucide-react'
import {
  CAKE_OPTIONS,
  CELEBRATION_OCCASIONS,
  CONTACT,
  MENU,
  WEEK_SHOWS,
  whatsappLink,
} from '../data'
import { VegMark, WhatsAppIcon } from './common'

const TABLE_SLOTS = [
  '11:00am',
  '11:30am',
  '12:00pm',
  '12:30pm',
  '1:00pm',
  '1:30pm',
  '2:00pm',
  '2:30pm',
]

function buildBookingDays() {
  const base = new Date()
  base.setHours(0, 0, 0, 0)
  return Array.from({ length: 7 }, (_, offset) => {
    const d = new Date(base)
    d.setDate(base.getDate() + offset)
    const monthLong = d.toLocaleDateString('en-US', { month: 'long' }).toUpperCase()
    const weekdayLong = d.toLocaleDateString('en-US', { weekday: 'long' })
    const dayNum = d.getDate()
    const firstShow = WEEK_SHOWS.find((s) => s.dayOffset === offset)
    return { offset, monthLong, weekdayLong, dayNum, firstShow }
  })
}

function makeTableRef() {
  return `RGM-TBL-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
}

export default function TableBooking({ onClose }) {
  const days = useMemo(() => buildBookingDays(), [])
  const [selectedDay, setSelectedDay] = useState(0)
  const [slot, setSlot] = useState(TABLE_SLOTS[3]) // 12:30pm
  const [partySize, setPartySize] = useState(2)
  const [category, setCategory] = useState('Everything')
  const [vegOnly, setVegOnly] = useState(false)
  const [cart, setCart] = useState({})
  const [celebrating, setCelebrating] = useState(false)
  const [occasion, setOccasion] = useState(CELEBRATION_OCCASIONS[0])
  const [cakeId, setCakeId] = useState(null)
  const [notes, setNotes] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(null)

  const overlayRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const activeDay = days.find((d) => d.offset === selectedDay) || days[0]

  const allDishes = useMemo(
    () =>
      Object.entries(MENU).flatMap(([cat, items]) =>
        items.map((item) => ({ ...item, category: cat, key: `${cat}:${item.name}` }))
      ),
    []
  )

  const menuGroups = useMemo(() => {
    const cats = category === 'Everything' ? Object.keys(MENU) : [category]
    return cats
      .map((cat) => ({
        cat,
        items: allDishes.filter((d) => d.category === cat && (!vegOnly || d.veg)),
      }))
      .filter((g) => g.items.length > 0)
  }, [allDishes, category, vegOnly])

  const cartItems = useMemo(
    () => allDishes.filter((d) => cart[d.key] > 0).map((d) => ({ ...d, qty: cart[d.key] })),
    [allDishes, cart]
  )

  const selectedCake = useMemo(
    () => (celebrating && cakeId ? CAKE_OPTIONS.find((c) => c.id === cakeId) || null : null),
    [celebrating, cakeId]
  )

  const foodEstimate =
    cartItems.reduce((sum, i) => sum + i.price * i.qty, 0) + (selectedCake ? selectedCake.price : 0)

  const adjustQty = (key, delta) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[key] || 0) + delta)
      if (next === 0) {
        const copy = { ...prev }
        delete copy[key]
        return copy
      }
      return { ...prev, [key]: next }
    })
  }

  const validPhone = /^[6-9]\d{9}$/.test(phone)
  const canSubmit = name.trim().length > 0 && validPhone

  const submitTable = (e) => {
    e.preventDefault()
    if (!canSubmit) return
    const ref = makeTableRef()
    const foodLines = cartItems.length
      ? '\n\nPre-ordered Food (payable at table):\n' +
        cartItems.map((i) => `• ${i.qty}× ${i.name} (₹${i.price * i.qty})`).join('\n')
      : ''
    const celLines = celebrating
      ? `\n\nCelebration: ${occasion}` +
        (selectedCake ? `\nCake: ${selectedCake.name} (₹${selectedCake.price})` : '') +
        (notes.trim() ? `\nNotes: ${notes.trim()}` : '')
      : ''

    const msg =
      `Hello The Ragam Cafe! Table Booking (${ref})\n\n` +
      `Venue: Sahakara Nagar, Bengaluru\n` +
      `Date: ${activeDay.weekdayLong}, ${activeDay.dayNum} ${activeDay.monthLong}\n` +
      `Time: ${slot}\n` +
      `Guests: ${partySize}` +
      foodLines +
      celLines +
      `\n\nName: ${name.trim()}\nPhone: ${phone}` +
      (email.trim() ? `\nEmail: ${email.trim()}` : '')

    const link = whatsappLink(msg)
    window.open(link, '_blank', 'noopener')
    setDone({
      ref,
      link,
      day: activeDay,
      slot,
      partySize,
      items: cartItems,
      cake: selectedCake,
      estimate: foodEstimate,
    })
    overlayRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetForm = () => {
    setCart({})
    setCelebrating(false)
    setCakeId(null)
    setNotes('')
    setDone(null)
  }

  return (
    <div ref={overlayRef} className="book-overlay" role="dialog" aria-modal="true" aria-label="Book a table">
      <header className="book-topbar">
        <div className="container book-topbar-inner">
          <div className="book-brand">
            <img src="/logo.png" alt="The Ragam Cafe" />
            <div>
              <strong>The Ragam Cafe</strong>
              <span>Sahakara Nagar, Bengaluru</span>
            </div>
          </div>
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Home page
          </button>
        </div>
      </header>

      <div className="container book-wrap">
        {done ? (
          <section className="book-card book-done">
            <CheckCircle2 size={46} className="done-check" />
            <h2>Table booked</h2>
            <p className="hint">
              Reference <strong>{done.ref}</strong> · {done.day.weekdayLong}, {done.day.dayNum}{' '}
              {done.day.monthLong} at {done.slot} · {done.partySize} {done.partySize === 1 ? 'guest' : 'guests'} · Sahakara Nagar
            </p>

            {(done.items.length > 0 || done.cake) && (
              <ul className="book-bill">
                {done.items.map((i) => (
                  <li key={i.key}>
                    <span>{i.qty} × {i.name}</span>
                    <strong>₹{i.price * i.qty}</strong>
                  </li>
                ))}
                {done.cake && (
                  <li>
                    <span>{done.cake.name}</span>
                    <strong>₹{done.cake.price}</strong>
                  </li>
                )}
                <li className="sum">
                  <span>Estimated bill (payable at table)</span>
                  <strong>₹{done.estimate}</strong>
                </li>
              </ul>
            )}

            <div className="book-note">
              No ticket needed and nothing to pay right now — you order and pay at the table. Your table is held for 90 minutes.
            </div>

            <div className="book-actions">
              <a className="btn btn-whatsapp" href={done.link} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon width={18} height={18} /> Open WhatsApp Confirmation
              </a>
              <button type="button" className="btn btn-outline" onClick={resetForm}>
                Book another
              </button>
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Home page
              </button>
            </div>
          </section>
        ) : (
          <form className="book-card" onSubmit={submitTable} noValidate>
            <h2>Book a table</h2>
            <p className="hint">
              The cafe without the music. No ticket, nothing to pay now — you order at the table.
            </p>

            <h3 className="book-cat">Which cafe?</h3>
            <div className="book-branch-grid">
              <div className="book-branch active">
                <strong>Sahakara Nagar</strong>
                <span>Bengaluru</span>
                <small>{CONTACT.address}</small>
              </div>
            </div>

            <h3 className="book-cat">When?</h3>
            <div className="book-days" role="tablist" aria-label="Choose date">
              {days.map((d) => {
                const active = d.offset === selectedDay
                return (
                  <button
                    key={d.offset}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`book-day ${active ? 'active' : ''}`}
                    onClick={() => setSelectedDay(d.offset)}
                  >
                    <small>{d.monthLong}</small>
                    <strong>{d.dayNum}</strong>
                    <span>{d.weekdayLong}</span>
                  </button>
                )
              })}
            </div>

            <h3 className="book-cat">What time?</h3>
            <div className="book-food-chips" style={{ marginBottom: '8px' }}>
              {TABLE_SLOTS.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`chip ${slot === t ? 'active' : ''}`}
                  onClick={() => setSlot(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <p className="hint" style={{ marginBottom: '6px' }}>
              The table is yours for 90 minutes.{' '}
              {activeDay.firstShow
                ? `A jam session starts at ${activeDay.firstShow.time}, so dining finishes before then.`
                : 'Walk-in and daytime reservations are open all afternoon.'}
            </p>

            <h3 className="book-cat">How many of you?</h3>
            <div className="book-party-grid">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={partySize === n}
                  className={`book-choice ${partySize === n ? 'active' : ''}`}
                  onClick={() => setPartySize(n)}
                >
                  <strong>{n}</strong>
                </button>
              ))}
            </div>

            <h3 className="book-cat">Food, if you would like it ready</h3>
            <p className="hint">
              Optional. Order now and it is prepared for your table, or leave it and order when you sit down. Either way you pay at the table.
            </p>
            <div className="book-food-chips">
              {['Everything', 'Starters', 'Main Course', 'Desserts', 'Beverages'].map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`chip ${category === c ? 'active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
              <button
                type="button"
                className={`chip ${vegOnly ? 'active' : ''}`}
                onClick={() => setVegOnly((v) => !v)}
              >
                Veg only
              </button>
            </div>

            <div className="book-grouped-menu">
              {menuGroups.map((group) => (
                <div key={group.cat} className="book-menu-group">
                  <h4 className="book-cat-title">{group.cat}</h4>
                  {group.items.map((item) => {
                    const q = cart[item.key] || 0
                    return (
                      <div key={item.key} className={`book-menu-row ${item.image ? 'has-thumb' : ''}`}>
                        {item.image && <img src={item.image} alt={item.name} className="book-dish-thumb" loading="lazy" />}
                        <div className="book-menu-info">
                          <h4>
                            <VegMark veg={item.veg} /> {item.name}
                          </h4>
                          <p>{item.desc}</p>
                        </div>
                        <span className="price">₹{item.price}</span>
                        <div className="book-qty">
                          <button
                            type="button"
                            onClick={() => adjustQty(item.key, -1)}
                            disabled={q === 0}
                            aria-label={`Remove ${item.name}`}
                          >
                            <Minus size={14} />
                          </button>
                          <span>{q}</span>
                          <button
                            type="button"
                            onClick={() => adjustQty(item.key, 1)}
                            aria-label={`Add ${item.name}`}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>

            <h3 className="book-cat">Celebrating something?</h3>
            <p className="hint">
              Optional. No band plays during these hours, so there is no song — but a cake and a special table setup we can do.
            </p>
            <div className="book-cel-toggle">
              <button
                type="button"
                aria-pressed={!celebrating}
                className={`book-choice ${!celebrating ? 'active' : ''}`}
                onClick={() => setCelebrating(false)}
              >
                <strong>No, just the table</strong>
              </button>
              <button
                type="button"
                aria-pressed={celebrating}
                className={`book-choice ${celebrating ? 'active' : ''}`}
                onClick={() => setCelebrating(true)}
              >
                <strong>Yes</strong>
              </button>
            </div>

            {celebrating && (
              <div className="book-cel-form">
                <div className="chip-row book-chips">
                  {CELEBRATION_OCCASIONS.map((occ) => (
                    <button
                      key={occ}
                      type="button"
                      className={`chip ${occasion === occ ? 'active' : ''}`}
                      onClick={() => setOccasion(occ)}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
                <div>
                  <span className="book-sublabel">Add a cake (optional, pay at table)</span>
                  <div className="book-cakes-grid">
                    <button
                      type="button"
                      className={`book-choice ${cakeId === null ? 'active' : ''}`}
                      onClick={() => setCakeId(null)}
                    >
                      <strong>No cake</strong>
                      <span>Skip cake</span>
                    </button>
                    {CAKE_OPTIONS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        className={`book-choice ${cakeId === c.id ? 'active' : ''}`}
                        onClick={() => setCakeId(c.id)}
                      >
                        <strong>{c.name}</strong>
                        <span>₹{c.price}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <label className="book-field">
                  Anything we should know?
                  <textarea
                    rows="3"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="A birthday, a high chair, somewhere shaded"
                  />
                </label>
              </div>
            )}

            {foodEstimate > 0 && (
              <div className="book-note">
                Estimated pre-order at the table: <strong>₹{foodEstimate}</strong> (nothing to pay now).
              </div>
            )}

            <h3 className="book-cat">How do we reach you?</h3>
            <div className="book-details-form">
              <div className="form-row">
                <label className="book-field">
                  Your name
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                  />
                </label>
                <label className="book-field">
                  Mobile number
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="10 digits"
                    autoComplete="tel"
                  />
                </label>
              </div>
              <label className="book-field">
                Email <small>(optional)</small>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </label>
            </div>

            <div className="book-actions" style={{ alignItems: 'center', marginTop: '20px' }}>
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Back
              </button>
              <button type="submit" className="btn btn-primary" disabled={!canSubmit}>
                Book the table
              </button>
              {!canSubmit && (
                <span className="hint" style={{ margin: 0 }}>
                  Your name and number, please
                </span>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
