import { useEffect, useMemo, useRef, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { CAKE_OPTIONS, CONTACT, WEEK_SHOWS, whatsappLink } from '../data'
import { WhatsAppIcon } from './common'

const EVENT_OCCASIONS = [
  'Birthday',
  'Anniversary',
  'Engagement',
  'Baby shower',
  'Corporate',
  'Get-together',
  'Other',
]

const MUSIC_OPTIONS = [
  { id: 'band', title: 'Yes, with the band', sub: 'a live jamming set for your group', note: 'included in the hire' },
  { id: 'none', title: 'No music', sub: 'just the space and the food', note: '−₹7,000 per session' },
  { id: 'unsure', title: 'Not sure yet', sub: 'talk it through with us', note: '' },
]

const SET_MENUS = [
  {
    id: 'classic',
    name: 'Classic Cafe Spread',
    price: 599,
    items: ['2 Starters', '2 Mains + Rice/Bread', '1 Beverage', '1 Dessert'],
  },
  {
    id: 'signature',
    name: 'Ragam Signature Feast',
    price: 699,
    items: ['3 Starters', '3 Mains + Biryani/Dosa', '2 Beverages', '2 Desserts'],
  },
  {
    id: 'grand',
    name: 'Grand Celebration Spread',
    price: 999,
    items: ['4 Starters', '4 Mains + Live Counter', 'Unlimited Beverages', '2 Desserts'],
  },
]

function getSessionsForDate(iso) {
  if (!iso) return []
  const d = new Date(iso + 'T00:00')
  const day = d.getDay()
  if (day === 0 || day === 6) {
    return ['12:00pm–1:50pm', '2:00pm–3:50pm', '6:00pm–7:50pm', '8:00pm–9:50pm']
  }
  return ['6:00pm–7:50pm', '8:00pm–9:50pm']
}

const CAKE_SIZES = [
  { id: 'none', title: 'None', sub: 'no cake', price: 0 },
  { id: 'half', title: '0.5 kg', sub: 'serves 4 to 6', price: 800 },
  { id: 'one', title: '1 kg', sub: 'serves 8 to 12', price: 1400 },
]

const DECOR_OPTIONS = [
  {
    id: 'none',
    priceLabel: 'None',
    title: 'no decoration',
    price: 0,
    bullets: ['Come as the cafe is'],
  },
  {
    id: 'table',
    priceLabel: '₹4,999',
    title: 'Table styling',
    price: 4999,
    bullets: [
      'Balloon cluster at the table',
      'Fresh flowers on the table',
      'Printed name and occasion sign',
      'Candles and tea lights',
    ],
  },
  {
    id: 'backdrop',
    priceLabel: '₹9,999',
    title: 'Backdrop',
    price: 9999,
    bullets: [
      'Balloon backdrop wall in your colours',
      'Fairy lights across the seating',
      'Fresh flowers on the table',
      'Styled cake table',
      'Printed name and occasion sign',
      'Candles and tea lights',
    ],
  },
  {
    id: 'full',
    priceLabel: '₹14,999',
    title: 'Full cafe',
    price: 14999,
    bullets: [
      'Themed backdrop with fresh flower installation',
      'Entrance arch',
      'Lanterns and fairy lights through the cafe',
      'Styled cake table with linen',
      'Fresh flowers on every table',
      'Personalised signage',
      'Candles and tea lights',
    ],
  },
]

function buildMonths() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Array.from({ length: 3 }, (_, idx) => {
    const first = new Date(today.getFullYear(), today.getMonth() + idx, 1)
    const year = first.getFullYear()
    const month = first.getMonth()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const leadingBlanks = first.getDay()
    const label = first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    const cells = []
    for (let i = 0; i < leadingBlanks; i++) cells.push(null)
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day)
      const diffDays = Math.round((date - today) / 86400000)
      const past = diffDays < 0
      const showsCount =
        diffDays >= 0 && diffDays < 10
          ? WEEK_SHOWS.filter((s) => s.dayOffset === diffDays).length
          : date.getDay() === 0 || date.getDay() === 6
          ? 2
          : 1
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
      cells.push({ day, date, iso, past, showsCount })
    }
    return { key: `${year}-${month}`, label, cells }
  })
}

function makeEventRef() {
  return `RGM-EVT-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
}

export default function CelebrationBooking({ onClose }) {
  const months = useMemo(() => buildMonths(), [])
  const [monthIdx, setMonthIdx] = useState(0)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedSessions, setSelectedSessions] = useState([])
  const [guests, setGuests] = useState(30)
  const [occasion, setOccasion] = useState('')
  const [music, setMusic] = useState('unsure')
  const [foodMode, setFoodMode] = useState('discuss') // 'set' | 'discuss'
  const [setMenuId, setSetMenuId] = useState(SET_MENUS[1].id)
  const [cakeSize, setCakeSize] = useState('none')
  const [cakeFlavour, setCakeFlavour] = useState(CAKE_OPTIONS[0].name)
  const [decorId, setDecorId] = useState('none')
  const [photo, setPhoto] = useState(false)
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

  const activeMonth = months[monthIdx]
  const availableSessions = useMemo(() => getSessionsForDate(selectedDate), [selectedDate])

  const chosenCake = CAKE_SIZES.find((c) => c.id === cakeSize) || CAKE_SIZES[0]
  const chosenDecor = DECOR_OPTIONS.find((d) => d.id === decorId) || DECOR_OPTIONS[0]
  const chosenMusic = MUSIC_OPTIONS.find((m) => m.id === music) || MUSIC_OPTIONS[2]
  const chosenSet = SET_MENUS.find((s) => s.id === setMenuId) || SET_MENUS[0]

  const isWeekend = selectedDate ? [0, 6].includes(new Date(selectedDate + 'T00:00').getDay()) : false
  const baseSessionHire = isWeekend ? 25000 : 20000
  const sessionHire = music === 'none' ? baseSessionHire - 7000 : baseSessionHire
  const sessionCount = selectedDate ? Math.max(1, selectedSessions.length) : 0
  const venueHireTotal = sessionCount * sessionHire

  const foodTotal = foodMode === 'set' ? chosenSet.price * guests : 0
  const photoTotal = photo ? 10000 : 0
  const extrasTotal = foodTotal + chosenCake.price + chosenDecor.price + photoTotal
  const grandTotal = venueHireTotal + extrasTotal

  const selectedDayObj = selectedDate ? new Date(selectedDate + 'T00:00') : null
  const selectedWeekday = selectedDayObj
    ? selectedDayObj.toLocaleDateString('en-US', { weekday: 'long' })
    : ''
  const selectedStamp = selectedDayObj
    ? `${selectedDayObj.toLocaleDateString('en-US', { weekday: 'short' })} ${selectedDayObj.toLocaleDateString('en-US', { month: 'short' })} ${selectedDayObj.getDate()} ${selectedDayObj.getFullYear()}`
    : ''

  const pickDate = (iso) => {
    setSelectedDate(iso)
    const slots = getSessionsForDate(iso)
    setSelectedSessions(slots.length ? [slots.includes('6:00pm–7:50pm') ? '6:00pm–7:50pm' : slots[0]] : [])
  }

  const toggleSession = (slot) => {
    setSelectedSessions((prev) => {
      if (prev.includes(slot)) {
        return prev.length > 1 ? prev.filter((s) => s !== slot) : prev
      }
      return [...prev, slot]
    })
  }

  const validPhone = /^[6-9]\d{9}$/.test(phone)
  const canSubmit =
    Boolean(selectedDate) &&
    selectedSessions.length > 0 &&
    guests > 0 &&
    Boolean(occasion) &&
    name.trim().length > 0 &&
    validPhone

  const submitEnquiry = (e) => {
    e.preventDefault()
    if (!canSubmit) return
    const ref = makeEventRef()
    const prettyDate = new Date(selectedDate + 'T00:00').toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })

    const msg =
      `Hello The Ragam Cafe! Celebration Enquiry (${ref})\n\n` +
      `Venue: Sahakara Nagar, Bengaluru\n` +
      `Date: ${prettyDate}\n` +
      `Sessions: ${selectedSessions.join(', ')}\n` +
      `Venue hire: ${sessionCount} × ₹${sessionHire.toLocaleString('en-IN')} = ₹${venueHireTotal.toLocaleString('en-IN')}\n` +
      `Guests: ${guests}\n` +
      `Occasion: ${occasion}\n` +
      `Live music: ${chosenMusic.title}\n` +
      `Food: ${
        foodMode === 'set'
          ? `${chosenSet.name} (₹${chosenSet.price} × ${guests} = ₹${foodTotal.toLocaleString('en-IN')})`
          : 'Discuss together'
      }\n` +
      `Cake: ${chosenCake.id === 'none' ? 'None' : `${chosenCake.title} (${cakeFlavour}, ₹${chosenCake.price.toLocaleString('en-IN')})`}\n` +
      `Decoration: ${chosenDecor.id === 'none' ? 'None' : `${chosenDecor.title} (${chosenDecor.priceLabel})`}\n` +
      `Photography & videography: ${photo ? 'Yes (₹10,000)' : 'No'}\n` +
      `Estimated total: Around ₹${grandTotal.toLocaleString('en-IN')}` +
      (notes.trim() ? `\nNotes: ${notes.trim()}` : '') +
      `\n\nName: ${name.trim()}\nPhone: ${phone}` +
      (email.trim() ? `\nEmail: ${email.trim()}` : '')

    const link = whatsappLink(msg)
    window.open(link, '_blank', 'noopener')
    setDone({
      ref,
      link,
      prettyDate,
      sessions: selectedSessions,
      venueHireTotal,
      grandTotal,
    })
    overlayRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetEnquiry = () => {
    setSelectedDate('')
    setSelectedSessions([])
    setOccasion('')
    setNotes('')
    setDone(null)
  }

  return (
    <div ref={overlayRef} className="book-overlay" role="dialog" aria-modal="true" aria-label="Plan a celebration">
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
            <h2>Enquiry sent</h2>
            <p className="hint">
              Reference <strong>{done.ref}</strong> · {occasion} for {guests} guests on {done.prettyDate} · Sahakara Nagar
            </p>

            <ul className="book-bill">
              <li>
                <span>Sessions ({done.sessions.join(', ')})</span>
                <strong>₹{done.venueHireTotal.toLocaleString('en-IN')}</strong>
              </li>
              <li>
                <span>Live music</span>
                <strong>{chosenMusic.title}</strong>
              </li>
              <li>
                <span>Food</span>
                <strong>{foodMode === 'set' ? `${chosenSet.name} (₹${foodTotal.toLocaleString('en-IN')})` : 'Discuss together'}</strong>
              </li>
              <li>
                <span>Cake</span>
                <strong>{chosenCake.id === 'none' ? 'None' : `${chosenCake.title} (₹${chosenCake.price.toLocaleString('en-IN')})`}</strong>
              </li>
              <li>
                <span>Decoration</span>
                <strong>{chosenDecor.id === 'none' ? 'None' : `${chosenDecor.title} (${chosenDecor.priceLabel})`}</strong>
              </li>
              <li>
                <span>Photography &amp; videography</span>
                <strong>{photo ? '₹10,000' : 'No'}</strong>
              </li>
              <li className="sum">
                <span>Estimated total</span>
                <strong>Around ₹{done.grandTotal.toLocaleString('en-IN')}</strong>
              </li>
            </ul>

            <div className="book-note">
              Nothing is charged or held until we have spoken. Our team will reach out with availability and a full quote.
            </div>

            <div className="book-actions">
              <a className="btn btn-whatsapp" href={done.link} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon width={18} height={18} /> Open WhatsApp Enquiry
              </a>
              <button type="button" className="btn btn-outline" onClick={resetEnquiry}>
                Back to start
              </button>
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Home page
              </button>
            </div>
          </section>
        ) : (
          <form className="book-card" onSubmit={submitEnquiry} noValidate>
            <h2>Tell us about your event</h2>
            <p className="hint">
              We will come back with a quote and confirm availability. Nothing is charged or held until we have spoken.
            </p>

            <h3 className="book-cat">Which cafe?</h3>
            <div className="book-branch-grid">
              <div className="book-branch active">
                <strong>Sahakara Nagar</strong>
                <span>Bengaluru</span>
                <small>60 seats · {CONTACT.address}</small>
              </div>
            </div>

            <h3 className="book-cat">When?</h3>
            <div className="book-food-chips" style={{ marginBottom: '14px' }}>
              {months.map((m, idx) => (
                <button
                  key={m.key}
                  type="button"
                  className={`chip ${monthIdx === idx ? 'active' : ''}`}
                  onClick={() => setMonthIdx(idx)}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="ev-cal-head">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </div>
            <div className="ev-cal-grid">
              {activeMonth.cells.map((cell, i) =>
                cell ? (
                  <button
                    key={cell.iso}
                    type="button"
                    disabled={cell.past}
                    className={`ev-cal-cell ${selectedDate === cell.iso ? 'active' : ''}`}
                    onClick={() => pickDate(cell.iso)}
                  >
                    <strong>{cell.day}</strong>
                    {!cell.past && (
                      <span>{cell.showsCount} {cell.showsCount === 1 ? 'set' : 'sets'}</span>
                    )}
                  </button>
                ) : (
                  <span key={`blank-${i}`} className="ev-cal-blank" aria-hidden="true" />
                )
              )}
            </div>
            <p className="hint" style={{ marginTop: '10px', marginBottom: '4px' }}>
              Each day shows how many public sessions we already run there.
            </p>
            {selectedDate ? (
              <>
                <p className="hint" style={{ marginBottom: '10px' }}>
                  {selectedStamp} selected.
                </p>
                <div className="book-food-chips" style={{ marginBottom: '12px' }}>
                  {availableSessions.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className={`chip ${selectedSessions.includes(slot) ? 'active' : ''}`}
                      onClick={() => toggleSession(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
                <div className="book-note ev-quote-box">
                  <p>
                    <strong>₹{sessionHire.toLocaleString('en-IN')} per 2-hour session</strong> at Sahakara Nagar on a{' '}
                    {selectedWeekday}, {music === 'none' ? 'space only (without live band)' : 'including a live set'}.
                  </p>
                  <p>
                    {sessionCount} × ₹{sessionHire.toLocaleString('en-IN')} ={' '}
                    <strong>₹{venueHireTotal.toLocaleString('en-IN')}</strong> venue hire.
                  </p>
                  {foodMode === 'set' && (
                    <p>
                      ₹{foodTotal.toLocaleString('en-IN')} set menu, ₹{chosenSet.price} × {guests} guests.
                    </p>
                  )}
                  {chosenCake.price > 0 && (
                    <p>₹{chosenCake.price.toLocaleString('en-IN')} cake.</p>
                  )}
                  {chosenDecor.price > 0 && (
                    <p>
                      ₹{chosenDecor.price.toLocaleString('en-IN')} decoration — {chosenDecor.title}.
                    </p>
                  )}
                  {photo && <p>₹10,000 photography and video.</p>}
                  {extrasTotal > 0 ? (
                    <p>
                      <strong>Around ₹{grandTotal.toLocaleString('en-IN')} in total.</strong>
                    </p>
                  ) : (
                    <p className="ev-quote-muted">Food and drinks are billed on top.</p>
                  )}
                  <p className="ev-quote-muted">We confirm the final figure on the call.</p>
                </div>
              </>
            ) : (
              <p className="hint">
                Pick a date. Planning further out than three months? Tell us in the notes.
              </p>
            )}

            <h3 className="book-cat">How many guests?</h3>
            <div className="book-field" style={{ maxWidth: '180px' }}>
              <input
                type="number"
                min="1"
                max="300"
                value={guests}
                onChange={(e) => setGuests(Math.max(0, parseInt(e.target.value, 10) || 0))}
              />
            </div>
            <p className="hint" style={{ marginTop: '8px' }}>
              {guests} of 60 seats at Sahakara Nagar.
              {guests > 60 && ' Large group? We will arrange custom seating.'}
            </p>

            <h3 className="book-cat">What is the occasion?</h3>
            <div className="book-food-chips">
              {EVENT_OCCASIONS.map((occ) => (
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

            <h3 className="book-cat">Live music?</h3>
            <div className="ev-grid-3">
              {MUSIC_OPTIONS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={music === m.id}
                  className={`book-choice ev-card-choice ${music === m.id ? 'active' : ''}`}
                  onClick={() => setMusic(m.id)}
                >
                  <strong>{m.title}</strong>
                  <span>{m.sub}</span>
                  {m.note && <em className={m.id === 'none' ? 'ev-green' : 'ev-gold'}>{m.note}</em>}
                </button>
              ))}
            </div>

            <h3 className="book-cat">Food</h3>
            <div className="ev-grid-2">
              <button
                type="button"
                aria-pressed={foodMode === 'set'}
                className={`book-choice ev-card-choice ${foodMode === 'set' ? 'active' : ''}`}
                onClick={() => setFoodMode('set')}
              >
                <strong>Set menu per head</strong>
                <span>we suggest a spread</span>
              </button>
              <button
                type="button"
                aria-pressed={foodMode === 'discuss'}
                className={`book-choice ev-card-choice ${foodMode === 'discuss' ? 'active' : ''}`}
                onClick={() => setFoodMode('discuss')}
              >
                <strong>Discuss it</strong>
                <span>we will work it out together</span>
              </button>
            </div>
            <p className="hint" style={{ marginTop: '10px' }}>
              South Indian, North Indian and continental menus available. We do not serve alcohol.
            </p>

            {foodMode === 'set' && (
              <div className="ev-grid-3" style={{ marginTop: '8px' }}>
                {SET_MENUS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`book-choice ev-card-choice ${setMenuId === s.id ? 'active' : ''}`}
                    onClick={() => setSetMenuId(s.id)}
                  >
                    <strong>{s.name}</strong>
                    <em className="ev-gold">₹{s.price} / head · ₹{(s.price * guests).toLocaleString('en-IN')} total</em>
                    <ul className="ev-bullets">
                      {s.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>
            )}

            <h3 className="book-cat">Cake</h3>
            <p className="hint">Optional. Baked to order and brought out when you want it.</p>
            <div className="ev-grid-3">
              {CAKE_SIZES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={cakeSize === c.id}
                  className={`book-choice ev-card-choice center ${cakeSize === c.id ? 'active' : ''}`}
                  onClick={() => setCakeSize(c.id)}
                >
                  <strong>{c.title}</strong>
                  <span>{c.sub}</span>
                  {c.price > 0 && <em className="ev-gold">₹{c.price.toLocaleString('en-IN')}</em>}
                </button>
              ))}
            </div>
            {cakeSize !== 'none' && (
              <div className="book-food-chips" style={{ marginTop: '12px', marginBottom: 0 }}>
                {CAKE_OPTIONS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`chip ${cakeFlavour === c.name ? 'active' : ''}`}
                    onClick={() => setCakeFlavour(c.name)}
                  >
                    {c.name.replace(' (500g)', '')}
                  </button>
                ))}
              </div>
            )}

            <h3 className="book-cat">Decoration</h3>
            <p className="hint">Optional, and a flat fee however long you book for.</p>
            <div className="ev-decor-grid">
              {DECOR_OPTIONS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={decorId === d.id}
                  className={`book-choice ev-decor-card ${decorId === d.id ? 'active' : ''}`}
                  onClick={() => setDecorId(d.id)}
                >
                  <strong>{d.priceLabel}</strong>
                  <span className="ev-decor-sub">{d.title}</span>
                  <ul className="ev-bullets">
                    {d.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>

            <h3 className="book-cat">Photography and videography</h3>
            <div className="ev-grid-2">
              <button
                type="button"
                aria-pressed={!photo}
                className={`book-choice ev-card-choice ${!photo ? 'active' : ''}`}
                onClick={() => setPhoto(false)}
              >
                <strong>No</strong>
                <span>we will not bring a shooter</span>
              </button>
              <button
                type="button"
                aria-pressed={photo}
                className={`book-choice ev-card-choice ${photo ? 'active' : ''}`}
                onClick={() => setPhoto(true)}
              >
                <strong>₹10,000</strong>
                <span>per session</span>
                <em className="ev-gold">covers one session</em>
              </button>
            </div>
            <ul className="ev-photo-notes">
              <li>1 Instagram reel, edited and ready to post</li>
              <li>20 edited photographs</li>
              <li>3 short videos</li>
            </ul>
            <p className="hint" style={{ marginTop: '6px' }}>
              Delivered within 7 working days. Shot by our team, so nothing to arrange yourself.
            </p>

            <h3 className="book-cat">Anything else we should know?</h3>
            <div className="book-field">
              <textarea
                rows="3"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Decor, timings, dietary needs, a rough budget"
              />
            </div>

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
                Send enquiry
              </button>
              {!canSubmit && (
                <span className="hint" style={{ margin: 0 }}>
                  Date, guests, occasion, your name and number, please.
                </span>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
