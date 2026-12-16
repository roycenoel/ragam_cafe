import { JAM_STEPS } from '../data'

export default function HowItRuns() {
  return (
    <section id="how-it-runs" className="section how-section">
      <div className="container">
        <div className="how-head">
          <h2>How a jam night runs</h2>
          <p>Book once and the evening is arranged around you.</p>
        </div>

        <div className="how-steps">
          {JAM_STEPS.map((step) => (
            <article key={step.num} className="how-step">
              <span className="how-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
