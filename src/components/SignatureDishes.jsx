import { SIGNATURE_DISHES } from '../data'
import { SectionTitle, VegMark } from './common'

export default function SignatureDishes() {
  return (
    <section className="section alt">
      <div className="container">
        <SectionTitle before="Signature" highlight="Dishes" subtitle="Our guests' favourites, crafted with love every day" />
        <div className="dish-grid">
          {SIGNATURE_DISHES.map((d) => (
            <article key={d.name} className="dish-card">
              <div className="dish-img">
                <img src={d.image} alt={d.name} loading="lazy" />
                <span className="dish-tag">{d.tag}</span>
              </div>
              <div className="dish-body">
                <div className="dish-top">
                  <h3>
                    <VegMark veg={d.veg} /> {d.name}
                  </h3>
                  <span className="price">₹{d.price}</span>
                </div>
                <p>{d.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
