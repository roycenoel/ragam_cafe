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
import { VegMark, WhatsAppIcon, scrollToId } from './common'

const COURSE_DEFAULTS = {
  Starters: 15,
  'Main Course': 30,
  Beverages: 10,
  Desserts: 75,
}

const TIMING_OPTIONS = [
  { offset: 0, label: 'At seating' },
  { offset: 15, label: 'As band starts (+15m)' },
  { offset: 30, label: 'Mid-session (+30m)' },
  { offset: 75, label: 'After live set (+75m)' },
]

function addMinutesToTime(timeStr, minsToAdd) {
  const m = timeStr.match(/^(\d{1,2}):(\d{2})(am|pm)$/i)
  if (!m) return timeStr
  let h = Number(m[1]) % 12
  if (m[3].toLowerCase() === 'pm') h += 12
  const total = h * 60 + Number(m[2]) + minsToAdd
  const outH24 = Math.floor(total / 60) % 24
  const outM = total % 60
  const period = outH24 >= 12 ? 'pm' : 'am'
  const outH12 = outH24 % 12 || 12
  return `${outH12}:${String(outM).padStart(2, '0')}${period}`
}

function buildBookingDays() {
  const base = new Date()
  base.setHours(0, 0, 0, 0)
  return Array.from({ length: 7 }, (_, offset) => {
    const d = new Date(base)
    d.setDate(base.getDate() + offset)
    const monthLong = d.toLocaleDateString('en-US', { month: 'long' }).toUpperCase()
    const weekdayLong = d.toLocaleDateString('en-US', { weekday: 'long' })
    const dayNum = d.getDate()
    const showsForDay = WEEK_SHOWS.filter((s) => s.dayOffset === offset)
    const minPrice = showsForDay.length ? Math.min(...showsForDay.map((s) => s.price)) : 299
    return { offset, monthLong, weekdayLong, dayNum, showsForDay, minPrice }
  })
}

function makeBookingRef() {
  return `RGM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
}

export default function SeatBooking({ show: initialShow, onClose }) {
  const days = useMemo(() => buildBookingDays(), [])
  const [selectedDay, setSelectedDay] = useState(
    initialShow && initialShow.dayOffset < 7 ? initialShow.dayOffset : 0
  )
  const [selectedShow, setSelectedShow] = useState(initialShow)
  const [seats, setSeats] = useState(2)
  const [category, setCategory] = useState('Everything')
  const [vegOnly, setVegOnly] = useState(false)
  const [foodSkipped, setFoodSkipped] = useState(false)
  const [cart, setCart] = useState({})
  const [comboAdded, setComboAdded] = useState(false)
  const [timings, setTimings] = useState(COURSE_DEFAULTS)
  const [celebrating, setCelebrating] = useState(false)
  const [occasion, setOccasion] = useState(CELEBRATION_OCCASIONS[0])
  const [celebrateWho, setCelebrateWho] = useState('')
  const [songRequest, setSongRequest] = useState('')
  const [celNotes, setCelNotes] = useState('')
  const [cakeId, setCakeId] = useState(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [optin, setOptin] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [phase, setPhase] = useState('form') // 'form' | 'review' | 'done'
  const [identError, setIdentError] = useState('')
  const [confirmed, setConfirmed] = useState(null)

  const seatsRef = useRef(null)
  const foodRef = useRef(null)
  const celRef = useRef(null)
  const detailsRef = useRef(null)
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
  const dayShows = activeDay.showsForDay

  const allDishes = useMemo(
    () =>
      Object.entries(MENU).flatMap(([cat, items]) =>
        items.map((item) => ({ ...item, category: cat, key: `${cat}:${item.name}` }))
      ),
    []
  )

  const popularDishes = useMemo(
    () => allDishes.filter((d) => d.popular && (!vegOnly || d.veg)),
    [allDishes, vegOnly]
  )

  const tableCombo = useMemo(() => {
    const starterQty = Math.ceil(seats / 2)
    const mainQty = Math.ceil(seats / 2)
    const bevQty = seats
    const starter = allDishes.find((d) => d.name === 'Paneer Tikka')
    const main = allDishes.find((d) => d.name === 'Ghee Roast Masala Dosa')
    const bev = allDishes.find((d) => d.name === 'Filter Coffee')
    const parts = [
      starter && { item: starter, qty: starterQty },
      main && { item: main, qty: mainQty },
      bev && { item: bev, qty: bevQty },
    ].filter(Boolean)
    const total = parts.reduce((sum, p) => sum + p.item.price * p.qty, 0)
    return { parts, total, perGuest: Math.round(total / seats) }
  }, [allDishes, seats])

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

  const cartCourses = useMemo(
    () => Object.keys(MENU).filter((cat) => cartItems.some((i) => i.category === cat)),
    [cartItems]
  )

  const selectedCake = useMemo(
    () => (celebrating && cakeId ? CAKE_OPTIONS.find((c) => c.id === cakeId) || null : null),
    [celebrating, cakeId]
  )

  const seatsTotal = selectedShow.price * seats
  const foodTotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0)
  const cakeTotal = selectedCake ? selectedCake.price : 0
  const grandTotal = seatsTotal + foodTotal + cakeTotal
  const totalDishes = cartItems.reduce((sum, i) => sum + i.qty, 0)

  const selectDay = (offset) => {
    setSelectedDay(offset)
    const shows = days.find((d) => d.offset === offset)?.showsForDay || []
    if (shows.length && !shows.some((s) => s.id === selectedShow.id)) {
      setSelectedShow(shows[0])
    }
  }

  const pickShow = (s) => {
    setSelectedShow(s)
    seatsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const pickSeats = (n) => {
    setSeats(n)
    setComboAdded(false)
    setFoodSkipped(false)
    foodRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const adjustQty = (key, delta) => {
    setComboAdded(false)
    setFoodSkipped(false)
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

  const addCombo = () => {
    setFoodSkipped(false)
    setCart((prev) => {
      const next = { ...prev }
      tableCombo.parts.forEach(({ item, qty }) => {
        next[item.key] = (next[item.key] || 0) + qty
      })
      return next
    })
    setComboAdded(true)
  }

  const skipFood = () => {
    setCart({})
    setComboAdded(false)
    setFoodSkipped(true)
    detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const continueFromTray = () => {
    if (foodSkipped || totalDishes > 0) {
      detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      celRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const goReview = (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setIdentError('Please enter your full name.')
      return
    }
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, '').slice(-10))) {
      setIdentError('Please enter a valid 10-digit mobile number.')
      return
    }
    setIdentError('')
    setPhase('review')
    overlayRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const confirmBooking = () => {
    if (!agreed) return
    const ref = makeBookingRef()
    const foodLines = cartItems.length
      ? '\n\nPre-ordered Food:\n' +
      cartItems
        .map(
          (i) =>
            `• ${i.qty}× ${i.name} (₹${i.price * i.qty} · at ${addMinutesToTime(
              selectedShow.time,
              timings[i.category] ?? 15
            )})`
        )
        .join('\n')
      : ''
    const celLines = celebrating
      ? `\n\nCelebration: ${occasion}` +
      (celebrateWho.trim() ? ` (${celebrateWho.trim()})` : '') +
      (songRequest.trim() ? `\nSong request: ${songRequest.trim()}` : '') +
      (selectedCake ? `\nCake: ${selectedCake.name} (₹${selectedCake.price})` : '') +
      (celNotes.trim() ? `\nNotes: ${celNotes.trim()}` : '')
      : ''

    const msg =
      `Hello The Ragam Cafe! Jam Night Booking (${ref})\n\n` +
      `Show: ${selectedShow.title}\n` +
      `When: ${activeDay.weekdayLong}, ${activeDay.dayNum} ${activeDay.monthLong} at ${selectedShow.time}\n` +
      `Venue: Sahakara Nagar, Bengaluru\n` +
      `Seats: ${seats} (₹${seatsTotal})` +
      foodLines +
      celLines +
      `\n\nTotal: ₹${grandTotal}\n` +
      `Name: ${name.trim()}\nPhone: ${phone}` +
      (email.trim() ? `\nEmail: ${email.trim()}` : '')

    const link = whatsappLink(msg)
    window.open(link, '_blank', 'noopener')
    setConfirmed({ ref, link, grandTotal, seatsTotal, items: cartItems, cake: selectedCake })
    setPhase('done')
    overlayRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const jumpToContact = () => {
    onClose()
    setTimeout(() => scrollToId('contact'), 60)
  }

  const dayLabel =
    selectedDay === 0
      ? 'Tonight'
      : selectedDay === 1
        ? 'Tomorrow'
        : `${activeDay.weekdayLong}, ${activeDay.dayNum} ${activeDay.monthLong.slice(0, 3)}`

  const jamStart = addMinutesToTime(selectedShow.time, 15)

  return (
    <div ref={overlayRef} className="book-overlay" role="dialog" aria-modal="true" aria-label="Book jam night seats">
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

      <div className={`container book-wrap ${phase === 'form' ? 'with-tray' : ''}`}>
        <div className="stepbar" aria-label="Booking progress">
          <span className="step-pill done">Type</span>
          <span className="step-pill done">Cafe</span>
          <span className="step-pill done">Show</span>
          <span className={`step-pill ${phase === 'form' ? 'now' : 'done'}`}>Seats</span>
          <span className={`step-pill ${totalDishes > 0 || foodSkipped ? 'done' : phase === 'form' ? 'now' : ''}`}>Food</span>
          <span className={`step-pill ${phase === 'form' ? 'now' : 'done'}`}>You</span>
          <span className={`step-pill ${phase === 'review' ? 'now' : phase === 'done' ? 'done' : ''}`}>Pay</span>
          <span className={`step-pill ${phase === 'done' ? 'now' : ''}`}>Done</span>
        </div>

        {phase === 'form' && (
          <>
            <section className="book-card book-stack">
              <h2>The Ragam Cafe</h2>
              <p className="hint">Sahakara Nagar runs live jamming nights in Bengaluru.</p>
              <button type="button" className="book-contact-chip" onClick={jumpToContact}>
                Contact us
              </button>
              <div className="book-branch-grid">
                <div className="book-branch active">
                  <strong>Sahakara Nagar</strong>
                  <span>Bengaluru</span>
                  <small>60 seats · {CONTACT.address}</small>
                </div>
              </div>
            </section>

            <section className="book-card book-stack">
              <h2>Pick your show</h2>
              <p className="hint">
                Sahakara Nagar runs {dayShows.length} {dayShows.length === 1 ? 'session' : 'sessions'} that day.
                Every session is 110 minutes and includes <strong>a full hour of live jamming</strong>. Seats are ₹{selectedShow.price} each.
              </p>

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
                      onClick={() => selectDay(d.offset)}
                    >
                      <small>{d.monthLong}</small>
                      <strong>{d.dayNum}</strong>
                      <span>{d.weekdayLong}</span>
                      <em>₹{d.minPrice}</em>
                    </button>
                  )
                })}
              </div>

              <div className="book-shows-grid">
                {dayShows.map((s) => {
                  const isCurrent = s.id === selectedShow.id
                  const sJamStart = addMinutesToTime(s.time, 15)
                  const sJamEnd = addMinutesToTime(s.time, 75)
                  const endTime = addMinutesToTime(s.time, 110)
                  const leftSeats = Math.max(4, 60 - s.booked)
                  return (
                    <article key={s.id} className={`book-show-card ${isCurrent ? 'active' : ''}`}>
                      <img src={s.image} alt={s.title} loading="lazy" />
                      <div className="book-show-body">
                        <h3>{s.title}</h3>
                        <div className="book-show-tags">
                          <span>{s.category}</span>
                          <span>1 hour live</span>
                        </div>
                        <div className="book-show-time">
                          <strong>{s.time}</strong>
                          <span>– {endTime}</span>
                        </div>
                        <div className="book-show-jam">
                          <strong>1 hour of jamming</strong>
                          <span>· {sJamStart}–{sJamEnd}</span>
                        </div>
                        <div className="book-show-foot">
                          <div>
                            <strong className="book-show-status">{s.status}</strong>
                            <small>{leftSeats} of 60 seats</small>
                          </div>
                          <button
                            type="button"
                            className={`btn ${isCurrent ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => pickShow(s)}
                          >
                            {isCurrent ? 'Selected' : 'Book now'}
                          </button>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            </section>

            <section ref={seatsRef} className="book-card book-stack">
              <h2>How many seats?</h2>
              <p className="hint">
                {Math.max(4, 60 - selectedShow.booked)} seats still open for the {selectedShow.time} session —{' '}
                <strong>1 hour of jamming</strong>, {jamStart} to {addMinutesToTime(selectedShow.time, 75)}. ₹{selectedShow.price} for 1 seat.
              </p>

              <div className="book-seats-grid five-col">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={seats === n}
                    className={`book-choice ${seats === n ? 'active' : ''}`}
                    onClick={() => pickSeats(n)}
                  >
                    <strong>{n}</strong>
                    <span>₹{selectedShow.price * n}</span>
                  </button>
                ))}
              </div>
            </section>

            <section ref={foodRef} className="book-card book-stack">
              <div className="book-food-head">
                <div>
                  <h2>Eat while the band plays</h2>
                  <p className="hint">
                    Order now and it reaches your table on the minute — starters at <strong>{jamStart}</strong>, exactly as the band begins. Nothing to carry, no queue, no waiting while the room fills.
                  </p>
                </div>
                {foodSkipped && (
                  <button type="button" className="btn btn-outline" onClick={() => setFoodSkipped(false)}>
                    Add food
                  </button>
                )}
              </div>

              {foodSkipped ? (
                <div className="book-note" style={{ marginTop: 0 }}>
                  Food skipped — you can order directly at the table when you arrive, or tap <strong>Add food</strong> above.
                </div>
              ) : (
                <>
                  <div className="book-combo-box">
                    <div>
                      <strong>Dinner for your table of {seats}</strong>
                      <span className="combo-items">
                        {tableCombo.parts.map((p) => `${p.qty} × ${p.item.name}`).join(' · ')}
                      </span>
                      <span className="combo-price">
                        ₹{tableCombo.total} · about ₹{tableCombo.perGuest} a guest · change anything after
                      </span>
                    </div>
                    <button type="button" className="btn btn-primary" onClick={addCombo}>
                      {comboAdded ? 'Added ✓' : 'Add all'}
                    </button>
                  </div>

                  <span className="book-rail-label">MOST ORDERED AT SAHAKARA NAGAR</span>
                  <div className="book-popular-rail">
                    {popularDishes.map((d) => {
                      const q = cart[d.key] || 0
                      return (
                        <button
                          key={d.key}
                          type="button"
                          className={`book-pop-card ${q > 0 ? 'has-qty' : ''}`}
                          onClick={() => adjustQty(d.key, 1)}
                        >
                          <img src={d.image} alt={d.name} loading="lazy" />
                          <div className="book-pop-body">
                            <strong>{d.name}</strong>
                            <footer>
                              <span>₹{d.price}</span>
                              <em>{q > 0 ? `${q} added` : 'add'}</em>
                            </footer>
                          </div>
                        </button>
                      )
                    })}
                  </div>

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
                        <h3 className="book-cat-title">{group.cat}</h3>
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
                </>
              )}
            </section>

            {cartCourses.length > 0 && (
              <section className="book-card book-stack">
                <h2>When should the food reach your table?</h2>
                <p className="hint">
                  Session starts at {selectedShow.time}; live jamming runs {jamStart} – {addMinutesToTime(selectedShow.time, 75)}.
                </p>
                <div className="book-timing-list">
                  {cartCourses.map((course) => {
                    const chosen = timings[course] ?? COURSE_DEFAULTS[course] ?? 15
                    return (
                      <div key={course} className="book-timing-block">
                        <header>
                          <strong>{course}</strong>
                          <span>Serving at {addMinutesToTime(selectedShow.time, chosen)}</span>
                        </header>
                        <div className="chip-row book-timing-chips">
                          {TIMING_OPTIONS.map((opt) => (
                            <button
                              key={opt.offset}
                              type="button"
                              className={`chip ${chosen === opt.offset ? 'active' : ''}`}
                              onClick={() => setTimings((prev) => ({ ...prev, [course]: opt.offset }))}
                            >
                              {opt.label} ({addMinutesToTime(selectedShow.time, opt.offset)})
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>
            )}

            <section ref={celRef} className="book-card book-stack">
              <h2>Celebrating something?</h2>
              <p className="hint">Optional. Tell us and the band will make a moment of it.</p>
              <div className="chip-row book-chips">
                <button
                  type="button"
                  className={`chip ${!celebrating ? 'active' : ''}`}
                  onClick={() => setCelebrating(false)}
                >
                  No, just booking
                </button>
                <button
                  type="button"
                  className={`chip ${celebrating ? 'active' : ''}`}
                  onClick={() => setCelebrating(true)}
                >
                  Yes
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
                  <div className="form-row">
                    <label className="book-field">
                      Who are we celebrating?
                      <input
                        type="text"
                        value={celebrateWho}
                        onChange={(e) => setCelebrateWho(e.target.value)}
                        placeholder="e.g. Rohan's Birthday"
                      />
                    </label>
                    <label className="book-field">
                      Song request (optional)
                      <input
                        type="text"
                        value={songRequest}
                        onChange={(e) => setSongRequest(e.target.value)}
                        placeholder="Favourite track for the band"
                      />
                    </label>
                  </div>
                  <div>
                    <span className="book-sublabel">Add a cake (optional)</span>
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
                    Anything else we should know?
                    <textarea
                      rows="3"
                      value={celNotes}
                      onChange={(e) => setCelNotes(e.target.value)}
                      placeholder="Allergies, surprise plans, seating requests"
                    />
                  </label>
                </div>
              )}
            </section>

            <section ref={detailsRef} className="book-card book-stack">
              <h2>Who shall we book it for?</h2>
              <p className="hint">So we can confirm your booking and reach you if anything changes.</p>

              <form onSubmit={goReview} className="book-details-form" noValidate>
                <div className="form-row">
                  <label className="book-field">
                    Full name
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => { setName(e.target.value); setIdentError('') }}
                      placeholder="As you'd like it read at the door"
                      autoComplete="name"
                    />
                  </label>
                  <label className="book-field">
                    Mobile number
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={phone}
                      onChange={(e) => { setPhone(e.target.value.replace(/\D/g, '').slice(0, 10)); setIdentError('') }}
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
                    placeholder="For the GST invoice"
                    autoComplete="email"
                  />
                </label>

                <p className="hint" style={{ marginBottom: 0 }}>
                  We use your number to send this ticket and to reach you if a show changes. Nothing else, and we don&apos;t pass it on.
                </p>

                <label className="book-optin">
                  <input type="checkbox" checked={optin} onChange={(e) => setOptin(e.target.checked)} />
                  <span>Tell me what&apos;s playing. We&apos;ll send the week&apos;s line-up on WhatsApp, once a week at most. Reply STOP any time.</span>
                </label>

                {identError && <span className="field-error">{identError}</span>}

                <div className="book-actions">
                  <button type="button" className="btn btn-outline" onClick={onClose}>
                    Back
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Review order · ₹{grandTotal}
                  </button>
                </div>
              </form>
            </section>
          </>
        )}

        {phase === 'review' && (
          <section className="book-card book-stack">
            <h2>Confirm and book</h2>
            <p className="hint">For {name} · {phone}</p>

            <ul className="book-bill">
              <li>
                <span>{seats} × {selectedShow.title} ({dayLabel}, {selectedShow.time})</span>
                <strong>₹{seatsTotal}</strong>
              </li>
              {cartItems.map((i) => (
                <li key={i.key}>
                  <span>
                    {i.qty} × {i.name}{' '}
                    <small>(served {addMinutesToTime(selectedShow.time, timings[i.category] ?? 15)})</small>
                  </span>
                  <strong>₹{i.price * i.qty}</strong>
                </li>
              ))}
              {selectedCake && (
                <li>
                  <span>{selectedCake.name} ({occasion})</span>
                  <strong>₹{selectedCake.price}</strong>
                </li>
              )}
              <li className="sum">
                <span>Total</span>
                <strong>₹{grandTotal}</strong>
              </li>
            </ul>

            <h3 className="book-terms-title">Good to know</h3>
            <div className="book-terms">
              <h4>Entry and tickets</h4>
              <ol>
                <li>Seats are confirmed only once we reply and payment is received.</li>
                <li>
                  <strong>Cancellation: if you cancel, 80% of the amount paid is refunded and 20% is kept as a cancellation charge.</strong>{' '}
                  Cancel by calling or messaging us up to 2 hours before your session. Within 2 hours of the session there is no refund. Refunds go back to the original payment method, usually within 5 to 7 working days. If we cancel a session, you get a full refund or another date.
                </li>
                <li>Separate tickets are mandatory for every child aged 3 and above, so that guests seated behind have clear visibility.</li>
                <li>An internet handling fee per ticket may be levied. Please check the total amount before payment.</li>
                <li>We recommend arriving at least 10 minutes before your session for a seamless entry.</li>
                <li>Please do not book if you feel unwell.</li>
                <li>Unlawful resale, or attempted unlawful resale, of a ticket will lead to seizure or cancellation of that ticket without refund or other compensation.</li>
                <li>Rights of admission reserved.</li>
                <li>These terms and conditions are subject to change from time to time at the discretion of the organiser.</li>
              </ol>

              <h4>Food and beverages</h4>
              <ol>
                <li>The ticket price covers entry to the jam session only. Ordering food is not mandatory.</li>
                <li>We serve freshly prepared South Indian, North Indian, continental dishes, desserts and beverages — à la carte, billed separately from the ticket.</li>
                <li>No alcohol is served at our venue.</li>
                <li>Pre-ordered food is prepared to reach your table at the serving time shown on your booking. If you are running late, call us before your session starts and we will hold it back. Otherwise it is plated at the stated time and we cannot keep it hot indefinitely.</li>
                <li>Cakes are baked to order. Tell us as early as you can so we have time to prepare it.</li>
                <li>Add-ons and table requests are subject to availability on the day.</li>
                <li>Song requests depend on the band&apos;s repertoire. If they cannot play your request they will choose something that fits.</li>
                <li>All food is prepared in a shared kitchen. If you have an allergy, tell us in the notes and speak to staff on arrival — we cannot guarantee the absence of any ingredient.</li>
              </ol>

              <h4>Photography &amp; Videography Terms and Conditions</h4>
              <p>By attending this event, you acknowledge and agree to the following:</p>
              <ol type="A">
                <li>The organizers may capture photographs and video recordings during the event for promotional, archival, and social media purposes.</li>
                <li>Attendees may be filmed or photographed as part of the event audience.</li>
                <li>By entering the venue, you consent to the use of your image, voice, or likeness in any live or recorded video display, photograph, or other transmission or reproduction of the event in any media.</li>
                <li>The organizers reserve the right to use this content for promotional and marketing activities without any compensation or further approval required from attendees.</li>
                <li>Personal recording (photo/video) by attendees is allowed only in designated areas and should not interfere with the performance or disrupt others&apos; experience.</li>
                <li>Commercial use or media publication by individuals or third parties requires prior written consent from the organizers.</li>
              </ol>
            </div>

            <label className="book-optin" style={{ marginTop: '14px' }}>
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
              <span>I have read and accept the terms above, and I consent to being photographed or filmed as part of the audience.</span>
            </label>

            <div className="book-note">
              <strong>Cancellation:</strong> if you cancel (up to 2 hours before the session), 80% of the amount is refunded — a 20% cancellation charge applies.
              <br />
              <br />
              <strong>Your seats are held while you confirm.</strong> You will get your booking reference right away and can complete confirmation directly with The Ragam Cafe.
            </div>

            <div className="book-actions">
              <button type="button" className="btn btn-outline" onClick={() => setPhase('form')}>
                Back
              </button>
              <button type="button" className="btn btn-primary" disabled={!agreed} onClick={confirmBooking}>
                <WhatsAppIcon width={18} height={18} /> Confirm Booking · ₹{grandTotal}
              </button>
            </div>
          </section>
        )}

        {phase === 'done' && confirmed && (
          <section className="book-card book-done">
            <CheckCircle2 size={46} className="done-check" />
            <h2>Booked</h2>
            <p className="hint">
              Reference <strong>{confirmed.ref}</strong> · {dayLabel} at {selectedShow.time} · Sahakara Nagar
            </p>

            <ul className="book-bill">
              <li>
                <span>{seats} × {selectedShow.title}</span>
                <strong>₹{confirmed.seatsTotal}</strong>
              </li>
              {confirmed.items.map((i) => (
                <li key={i.key}>
                  <span>{i.qty} × {i.name} (at {addMinutesToTime(selectedShow.time, timings[i.category] ?? 15)})</span>
                  <strong>₹{i.price * i.qty}</strong>
                </li>
              ))}
              {confirmed.cake && (
                <li>
                  <span>{confirmed.cake.name}</span>
                  <strong>₹{confirmed.cake.price}</strong>
                </li>
              )}
              <li className="sum">
                <span>Total</span>
                <strong>₹{confirmed.grandTotal}</strong>
              </li>
            </ul>

            <div className="book-actions">
              <a className="btn btn-whatsapp" href={confirmed.link} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon width={18} height={18} /> Open WhatsApp Confirmation
              </a>
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Home page
              </button>
            </div>
          </section>
        )}
      </div>

      {phase === 'form' && (
        <div className="book-tray">
          <div className="container book-tray-inner">
            <div className="book-tray-total">
              <strong>₹{grandTotal}</strong>
              <span>
                {seats} {seats === 1 ? 'seat' : 'seats'}
                {totalDishes > 0 ? ` + ${totalDishes} ${totalDishes === 1 ? 'dish' : 'dishes'}` : ''}
                {selectedCake ? ' + cake' : ''}
              </span>
            </div>
            <div className="book-tray-actions">
              <button type="button" className="book-skip-btn" onClick={skipFood}>
                Skip food
              </button>
              <button type="button" className="btn btn-primary" onClick={continueFromTray}>
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
