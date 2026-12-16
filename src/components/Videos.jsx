import { useEffect, useState } from 'react'
import { Play, X } from 'lucide-react'
import { CONTACT, VIDEOS } from '../data'
import { SectionTitle, YoutubeIcon } from './common'

export default function Videos() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (!active) return
    const onKey = (e) => e.key === 'Escape' && setActive(null)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  return (
    <section id="videos" className="section">
      <div className="container">
        <SectionTitle
          before="Cafe"
          highlight="Videos"
          subtitle="Behind the scenes from our kitchen, coffee bar and weekend evenings"
        />
        <div className="video-grid">
          {VIDEOS.map((v) => (
            <button
              key={v.id}
              type="button"
              className="video-card"
              onClick={() => setActive(v)}
              aria-label={`Play ${v.title}`}
            >
              <div className="video-thumb">
                <img src={v.poster} alt={v.title} loading="lazy" />
                <span className="video-duration">{v.duration}</span>
                <span className="video-play" aria-hidden="true">
                  <Play size={22} fill="currentColor" />
                </span>
              </div>
              <div className="video-body">
                <span className="video-cat">{v.category}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="center video-cta">
          <a className="btn btn-outline" href={CONTACT.social.youtube} target="_blank" rel="noopener noreferrer">
            <YoutubeIcon /> Watch more on YouTube
          </a>
        </div>
      </div>

      {active && (
        <div className="lightbox" onClick={() => setActive(null)} role="dialog" aria-modal="true" aria-label={active.title}>
          <button className="lb-close" onClick={() => setActive(null)} aria-label="Close video">
            <X size={26} />
          </button>
          <div className="video-modal" onClick={(e) => e.stopPropagation()}>
            {active.embedUrl ? (
              <div className="video-frame">
                <iframe
                  src={active.embedUrl}
                  title={active.title}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="video-preview">
                <img src={active.poster} alt={active.title} />
                <div className="video-preview-overlay">
                  <span className="video-cat">{active.category} · {active.duration}</span>
                  <h3>{active.title}</h3>
                  <p>{active.desc}</p>
                  <a className="btn btn-primary" href={CONTACT.social.youtube} target="_blank" rel="noopener noreferrer">
                    <YoutubeIcon /> Watch on YouTube
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
