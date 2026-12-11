import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { GALLERY } from '../data'
import { SectionTitle } from './common'

const FILTERS = ['All', 'Food', 'Interiors', 'Experiences']

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [index, setIndex] = useState(null)
  const photos = GALLERY.filter((p) => filter === 'All' || p.category === filter)

  const close = () => setIndex(null)
  const step = useCallback((d) => setIndex((i) => (i + d + photos.length) % photos.length), [photos.length])

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index, step])

  return (
    <section id="gallery" className="section alt">
      <div className="container">
        <SectionTitle before="Our" highlight="Gallery" subtitle="A glimpse of our cafe" />
        <div className="chip-row">
          {FILTERS.map((f) => (
            <button key={f} className={`chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <div className="gallery-grid">
          {photos.map((p, i) => (
            <button key={p.src} className="gallery-item" onClick={() => setIndex(i)} aria-label={`Open ${p.alt}`}>
              <img src={p.src} alt={p.alt} loading="lazy" />
              <span className="gallery-caption">{p.alt}</span>
            </button>
          ))}
        </div>
      </div>

      {index !== null && (
        <div className="lightbox" onClick={close} role="dialog" aria-modal="true">
          <button className="lb-close" onClick={close} aria-label="Close"><X size={26} /></button>
          <button className="lb-nav prev" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous"><ChevronLeft size={30} /></button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={photos[index].src.replace('w=900', 'w=1600')} alt={photos[index].alt} />
            <figcaption>{photos[index].alt} · {index + 1} / {photos.length}</figcaption>
          </figure>
          <button className="lb-nav next" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next"><ChevronRight size={30} /></button>
        </div>
      )}
    </section>
  )
}
