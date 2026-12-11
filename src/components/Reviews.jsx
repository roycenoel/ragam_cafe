import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { CONTACT, REVIEWS } from '../data'
import { SectionTitle, Stars } from './common'

function usePerPage() {
  const get = () => (window.innerWidth < 700 ? 1 : window.innerWidth < 1024 ? 2 : 3)
  const [n, setN] = useState(get)
  useEffect(() => {
    const on = () => setN(get())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return n
}

export default function Reviews() {
  const perPage = usePerPage()
  const pages = Math.ceil(REVIEWS.length / perPage)
  const [page, setPage] = useState(0)
  const [paused, setPaused] = useState(false)
  const current = page % pages

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setPage((p) => (p + 1) % pages), 6000)
    return () => clearInterval(t)
  }, [paused, pages])

  const avg = (REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length).toFixed(1)

  return (
    <section id="reviews" className="section">
      <div className="container">
        <SectionTitle before="What Our" highlight="Customers" after="Say" />
        <div className="google-badge">
          <GoogleG />
          <strong>{avg}</strong>
          <Stars rating={Number(avg)} />
          <span>Based on Google reviews</span>
        </div>

        <div className="reviews-wrap" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <button className="round-btn" onClick={() => setPage((current - 1 + pages) % pages)} aria-label="Previous reviews">
            <ChevronLeft size={20} />
          </button>
          <div className="reviews-viewport">
            <div className="reviews-track" style={{ transform: `translateX(-${current * 100}%)` }}>
              {REVIEWS.map((r) => (
                <div key={r.name} className="review-slot" style={{ flexBasis: `${100 / perPage}%` }}>
                  <article className="review-card">
                    <Quote size={26} className="review-quote" fill="currentColor" />
                    <p>{r.text}</p>
                    <footer>
                      <span className="avatar">{r.name[0]}</span>
                      <div>
                        <strong>{r.name}</strong>
                        <small>{r.when}</small>
                      </div>
                      <Stars rating={r.rating} size={14} />
                    </footer>
                  </article>
                </div>
              ))}
            </div>
          </div>
          <button className="round-btn" onClick={() => setPage((current + 1) % pages)} aria-label="Next reviews">
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="dots-row">
          {Array.from({ length: pages }).map((_, i) => (
            <button key={i} className={i === current ? 'active' : ''} onClick={() => setPage(i)} aria-label={`Go to page ${i + 1}`} />
          ))}
        </div>

        <div className="center">
          <a className="btn btn-outline" href={CONTACT.googleReviews} target="_blank" rel="noopener noreferrer">
            <GoogleG /> Read &amp; write reviews on Google
          </a>
        </div>
      </div>
    </section>
  )
}

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  )
}
