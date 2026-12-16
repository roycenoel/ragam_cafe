import { ArrowRight, Users } from 'lucide-react'
import { CONTACT, GUESTS } from '../data'
import { InstagramIcon, SectionTitle, scrollToId } from './common'

export default function Guests() {
  return (
    <section id="guests" className="section alt">
      <div className="container">
        <SectionTitle
          before="Our Happy"
          highlight="Guests"
          subtitle="Smiles, stories and shared tables across every visit"
        />
        <div className="guests-grid">
          {GUESTS.map((g) => (
            <article key={g.name} className="guest-card">
              <div className="guest-img">
                <img src={g.image} alt={g.name} loading="lazy" />
                <span className="guest-badge">{g.occasion}</span>
              </div>
              <div className="guest-body">
                <h3>{g.name}</h3>
                <p>“{g.quote}”</p>
              </div>
            </article>
          ))}
        </div>

        <div className="guests-footer">
          <button className="btn btn-primary" onClick={() => scrollToId('reserve')}>
            <Users size={16} /> Plan Your Visit <ArrowRight size={15} />
          </button>
          <a className="btn btn-outline" href={CONTACT.social.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> Share Your Moment
          </a>
        </div>
      </div>
    </section>
  )
}
