import { useState } from 'react'
import { Send } from 'lucide-react'
import { EVENTS, IMAGES, whatsappLink } from '../data'
import { Icon, SectionTitle } from './common'

const EMPTY = { name: '', phone: '', type: 'Birthday Party', date: '', guests: '', notes: '' }

export default function Events() {
  const [form, setForm] = useState(EMPTY)
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const msg =
      `Hello The Ragam Cafe! I have an event enquiry.\n\n` +
      `Name: ${form.name}\nPhone: ${form.phone}\nOccasion: ${form.type}\n` +
      `Preferred date: ${form.date || 'Flexible'}\nGuests: ${form.guests || 'Not sure yet'}` +
      (form.notes ? `\nNotes: ${form.notes}` : '')
    window.open(whatsappLink(msg), '_blank', 'noopener')
    setSent(true)
    setForm(EMPTY)
  }

  return (
    <section id="events" className="section alt">
      <div className="container">
        <SectionTitle before="Events &" highlight="Celebrations" subtitle="Birthdays, get-togethers and group bookings, made special" />
        <div className="events-grid">
          <div className="events-left">
            <div className="events-banner" style={{ backgroundImage: `url(${IMAGES.events})` }}>
              <div>
                <h3>Celebrate with us</h3>
                <p>Tell us your occasion and we'll handle the décor, cake and menu.</p>
              </div>
            </div>
            <div className="event-types">
              {EVENTS.map((ev) => (
                <div key={ev.title} className="event-type">
                  <span className="event-icon"><Icon name={ev.icon} size={22} /></span>
                  <div>
                    <h4>{ev.title}</h4>
                    <p>{ev.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form className="enquiry-form" onSubmit={submit}>
            <h3>Send an Enquiry</h3>
            {sent && <p className="form-success">Thanks! Your enquiry was sent on WhatsApp. We'll get back to you soon.</p>}
            <div className="form-row">
              <label>Name<input required value={form.name} onChange={set('name')} placeholder="Your name" /></label>
              <label>Phone<input required type="tel" pattern="[0-9+\s-]{10,15}" value={form.phone} onChange={set('phone')} placeholder="10-digit mobile" /></label>
            </div>
            <div className="form-row">
              <label>
                Occasion
                <select value={form.type} onChange={set('type')}>
                  {['Birthday Party', 'Group Booking', 'Corporate Meetup', 'Anniversary', 'Other'].map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label>Guests<input type="number" min="2" max="200" value={form.guests} onChange={set('guests')} placeholder="Approx." /></label>
            </div>
            <label>Preferred Date<input type="date" value={form.date} onChange={set('date')} /></label>
            <label>Anything else?<textarea rows="3" value={form.notes} onChange={set('notes')} placeholder="Theme, cake, dietary needs…" /></label>
            <button className="btn btn-primary btn-block" type="submit">
              <Send size={16} /> Send via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
