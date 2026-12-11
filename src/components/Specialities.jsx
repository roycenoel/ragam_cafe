import { Clock, MapPin, Phone } from 'lucide-react'
import { CONTACT, SPECIALITIES } from '../data'
import { Icon, SectionTitle, scrollToId } from './common'
import Reservation from './Reservation'

export default function Specialities() {
  return (
    <section className="section specialities-section">
      <div className="container specialities-grid">
        <div>
          <SectionTitle before="Our" highlight="Specialities" subtitle="Discover the taste of The Ragam Cafe" />
          <div className="speciality-cards">
            {SPECIALITIES.map((s) => (
              <button key={s.title} className="speciality-card" onClick={() => scrollToId('menu')}>
                <div className="speciality-img">
                  <img src={s.image} alt={s.title} loading="lazy" />
                </div>
                <span className="speciality-icon">
                  <Icon name={s.icon} size={20} />
                </span>
                <h3>{s.title}</h3>
              </button>
            ))}
          </div>
          <div className="info-strip">
            <div className="info-item">
              <Clock size={22} />
              <div><small>Open Daily</small><strong>{CONTACT.hours[0].time}</strong></div>
            </div>
            <a className="info-item" href="#contact" onClick={(e) => { e.preventDefault(); scrollToId('contact') }}>
              <MapPin size={22} />
              <div><small>Find Us</small><strong>{CONTACT.address.split(',').slice(-2).join(',').trim()}</strong></div>
            </a>
            <a className="info-item" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>
              <Phone size={22} />
              <div><small>Call to Order</small><strong>{CONTACT.phone}</strong></div>
            </a>
          </div>
        </div>
        <Reservation />
      </div>
    </section>
  )
}
