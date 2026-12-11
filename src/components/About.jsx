import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { FEATURES, IMAGES } from '../data'
import { Icon } from './common'

export default function About() {
  const [more, setMore] = useState(false)
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="about-img">
          <img src={IMAGES.interior} alt="Inside The Ragam Cafe" loading="lazy" />
          <div className="about-img-badge">
            <strong>Bangalore's</strong>
            <span>Cozy Corner</span>
          </div>
        </div>

        <div className="about-text">
          <span className="eyebrow with-rule-right">About The Ragam Cafe</span>
          <h2>
            A Place for <em>Good Food</em> <br />
            and Great Company
          </h2>
          <p>
            At The Ragam Cafe, we bring together great food, warm ambience and a welcoming vibe. Whether it's a casual
            catch-up or a special celebration, we're here to make it memorable.
          </p>
          {more && (
            <p className="about-more">
              <em>Ragam</em> means melody, and that's how we think about food: every dish a composition of
              flavours, from the crackle of a ghee roast dosa to the slow, fragrant layers of our dum biryani. Our kitchen
              blends time-honoured South Indian recipes with continental favourites. Our baristas pull every
              shot with care. Warm lighting, lush greens and comfortable seating make the space a place to stay a while.
            </p>
          )}
          <button className="btn btn-primary" onClick={() => setMore(!more)}>
            {more ? 'Show Less' : 'Know More'} <ArrowRight size={16} />
          </button>
        </div>

        <div className="about-features">
          {FEATURES.map((f) => (
            <div key={f.label} className="feature">
              <Icon name={f.icon} size={30} strokeWidth={1.6} />
              <span>{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
