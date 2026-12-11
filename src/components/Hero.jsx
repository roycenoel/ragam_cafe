import { ArrowRight, CalendarDays } from 'lucide-react'
import { IMAGES, HERO_STATS } from '../data'
import { scrollToId } from './common'

function LeafSpray({ className }) {
  return (
    <svg className={className} viewBox="0 0 200 320" aria-hidden="true">
      <g fill="currentColor">
        <path d="M100 320 C 98 230, 100 140, 120 20" stroke="currentColor" strokeWidth="2.5" fill="none" />
        {[40, 80, 120, 160, 200, 240].map((y, i) => (
          <g key={y}>
            <path d={`M${104 + i * -1} ${y + 20} q -55 -25 -70 -65 q 45 5 70 65z`} />
            <path d={`M${106 + i * -1} ${y + 40} q 55 -25 70 -65 q -45 5 -70 65z`} opacity="0.85" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      <LeafSpray className="hero-leaf" />
      <div className="hero-image" style={{ backgroundImage: `url(${IMAGES.hero})` }} role="img" aria-label="Chicken biryani" />
      <div className="container hero-content">
        <span className="eyebrow with-rules">Welcome to The Ragam Cafe</span>
        <h1>
          Where Every <br />
          <em>Flavour</em> Has a Story
        </h1>
        <p>Good food, beautiful moments and unforgettable experiences.</p>
        <div className="hero-actions">
          <button className="btn btn-primary btn-lg" onClick={() => scrollToId('reserve')}>
            <CalendarDays size={17} /> Book a Table <ArrowRight size={16} />
          </button>
          <button className="btn btn-outline btn-lg" onClick={() => scrollToId('menu')}>
            Explore Menu
          </button>
        </div>
        <div className="hero-stats">
          {HERO_STATS.map((s) => (
            <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>
          ))}
        </div>
      </div>
    </section>
  )
}
