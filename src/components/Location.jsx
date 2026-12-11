import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { CONTACT, whatsappLink } from '../data'
import { SectionTitle, WhatsAppIcon } from './common'

export default function Location() {
  const q = encodeURIComponent(CONTACT.mapsQuery)
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle before="Find" highlight="Us" subtitle="We'd love to welcome you" />
        <div className="location-grid">
          <div className="map-frame">
            <iframe
              title="The Ragam Cafe location"
              src={`https://www.google.com/maps?q=${q}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="contact-card">
            <div className="contact-row">
              <MapPin size={20} />
              <div>
                <h4>Address</h4>
                <p>{CONTACT.address}</p>
              </div>
            </div>
            <div className="contact-row">
              <Clock size={20} />
              <div>
                <h4>Opening Hours</h4>
                {CONTACT.hours.map((h) => (
                  <p key={h.days} className="hours"><span>{h.days}</span><span>{h.time}</span></p>
                ))}
              </div>
            </div>
            <div className="contact-row">
              <Phone size={20} />
              <div>
                <h4>Call Us</h4>
                <p><a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a></p>
              </div>
            </div>
            <div className="contact-row">
              <Mail size={20} />
              <div>
                <h4>Email</h4>
                <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
              </div>
            </div>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer">
                <Navigation size={16} /> Get Directions
              </a>
              <a className="btn btn-whatsapp" href={whatsappLink('Hello The Ragam Cafe! I have a question.')} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon width={18} height={18} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
