import { OFFERS, whatsappLink } from '../data'
import { Icon, SectionTitle } from './common'

export default function Offers() {
  return (
    <section className="section offers-section">
      <div className="container">
        <SectionTitle before="Special" highlight="Offers" subtitle="Little reasons to drop by a little more often" light />
        <div className="offer-grid">
          {OFFERS.map((o) => (
            <article key={o.title} className="offer-card">
              <span className="offer-badge">{o.badge}</span>
              <span className="offer-icon">
                <Icon name={o.icon} size={26} />
              </span>
              <h3>{o.title}</h3>
              <span className="offer-time">{o.time}</span>
              <p>{o.desc}</p>
              <a className="offer-link" href={whatsappLink(`Hi! I'd like to know more about the "${o.title}" offer.`)} target="_blank" rel="noopener noreferrer">
                Enquire now →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
