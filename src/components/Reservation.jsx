import { useState } from 'react'
import { CalendarDays, CheckCircle2, Clock, Phone, User, Users } from 'lucide-react'
import { TIME_SLOTS, whatsappLink } from '../data'
import { WhatsAppIcon } from './common'

const today = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

const formatDate = (iso) =>
  new Date(iso + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })

const EMPTY = { date: '', time: '', guests: '', name: '', phone: '' }

export default function Reservation() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(null)

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value })
    setErrors({ ...errors, [k]: undefined })
  }

  const validate = () => {
    const e = {}
    if (!form.date) e.date = 'Pick a date'
    if (!form.time) e.time = 'Pick a time'
    if (!form.guests) e.guests = 'How many guests?'
    if (!form.name.trim()) e.name = 'Enter your name'
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, '').slice(-10))) e.phone = 'Enter a valid 10-digit mobile number'
    return e
  }

  const submit = (ev) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    const msg =
      `Hello The Ragam Cafe! I'd like to reserve a table.\n\n` +
      `Name: ${form.name.trim()}\nPhone: ${form.phone}\nDate: ${formatDate(form.date)}\nTime: ${form.time}\nGuests: ${form.guests}`
    const link = whatsappLink(msg)
    window.open(link, '_blank', 'noopener')
    setDone({ ...form, link })
    setForm(EMPTY)
  }

  return (
    <aside id="reserve" className="reserve-card">
      <div className="reserve-head">
        <h3>
          <span className="rule" /> Reserve Your Table <span className="rule" />
        </h3>
        <p>Make your next dining experience special.</p>
      </div>

      {done ? (
        <div className="reserve-done">
          <CheckCircle2 size={44} />
          <h4>Request sent, {done.name.split(' ')[0]}!</h4>
          <p>
            Your table for <strong>{done.guests}</strong> on <strong>{formatDate(done.date)}</strong> at{' '}
            <strong>{done.time}</strong> has been requested on WhatsApp. We'll confirm shortly.
          </p>
          <a className="link-btn" href={done.link} target="_blank" rel="noopener noreferrer">
            WhatsApp didn't open? Tap here
          </a>
          <button className="btn btn-outline" onClick={() => setDone(null)}>
            Make another booking
          </button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <Field icon={CalendarDays} error={errors.date}>
            <input type="date" min={today()} value={form.date} onChange={set('date')} aria-label="Select date" className={form.date ? '' : 'empty'} />
          </Field>
          <Field icon={Clock} error={errors.time} select>
            <select value={form.time} onChange={set('time')} aria-label="Select time">
              <option value="">Select Time</option>
              {TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field icon={Users} error={errors.guests} select>
            <select value={form.guests} onChange={set('guests')} aria-label="Number of guests">
              <option value="">No. of Guests</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={`${n} ${n === 1 ? 'guest' : 'guests'}`}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
              ))}
              <option value="9+ guests">9+ Guests (group)</option>
            </select>
          </Field>
          <Field icon={User} error={errors.name}>
            <input type="text" placeholder="Your Name" value={form.name} onChange={set('name')} autoComplete="name" />
          </Field>
          <Field icon={Phone} error={errors.phone}>
            <input type="tel" placeholder="Contact Number" value={form.phone} onChange={set('phone')} autoComplete="tel" inputMode="tel" />
          </Field>
          <button type="submit" className="btn btn-primary btn-block">
            <CalendarDays size={17} /> Book Now
          </button>
          <p className="reserve-note">
            <WhatsAppIcon width={14} height={14} /> Confirmation via WhatsApp
          </p>
        </form>
      )}
    </aside>
  )
}

function Field({ icon: I, error, select, children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''} ${select ? 'is-select' : ''}`}>
      <div className="field-box">
        <I size={17} className="field-icon" />
        {children}
      </div>
      {error && <span className="field-error">{error}</span>}
    </div>
  )
}
