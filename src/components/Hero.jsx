import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import {
  HERO_SCREENING,
  HERO_STATS,
  IMAGES,
  WEEK_FILTERS,
  WEEK_SHOWS,
  buildCalendarDays,
  getNextUpcomingShow,
} from '../data'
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

export default function Hero({ setWeekFilter, selectedDay, setSelectedDay }) {
  const days = useMemo(() => buildCalendarDays(10), [])
  const [dayWindow, setDayWindow] = useState(0)
  const [now, setNow] = useState(() => new Date())
  const [scene, setScene] = useState(0)

  const scenes = HERO_SCREENING.scenes
  const hasVideo = Boolean(HERO_SCREENING.videoUrl)

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (hasVideo) return
    const t = setInterval(() => setScene((s) => (s + 1) % scenes.length), 5000)
    return () => clearInterval(t)
  }, [hasVideo, scenes.length])

  const nextShow = useMemo(() => getNextUpcomingShow(now), [now])

  const selectedCount = useMemo(
    () => WEEK_SHOWS.filter((s) => s.dayOffset === selectedDay).length,
    [selectedDay]
  )

  const activeDay = days.find((d) => d.offset === selectedDay) || days[0]
  const visibleDays = days.slice(dayWindow, dayWindow + 7)

  const pickDay = (offset) => {
    setSelectedDay(offset)
    if (offset < dayWindow) setDayWindow(offset)
    if (offset >= dayWindow + 7) setDayWindow(offset - 6)
  }

  const jumpToDay = () => {
    setWeekFilter(WEEK_FILTERS[0])
    scrollToId('on-this-week')
  }

  const jumpToNext = () => {
    if (!nextShow) return
    setWeekFilter(WEEK_FILTERS[0])
    pickDay(nextShow.show.dayOffset)
    scrollToId('on-this-week')
  }

  return (
    <section id="home" className="hero">
      <LeafSpray className="hero-leaf" />
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow with-rules">Welcome to The Ragam Cafe</span>
          <h1>
            Where Every <br />
            <em>Flavour</em> Has a Story
          </h1>
          <p>Good food, beautiful moments and unforgettable experiences.</p>

          <div className="hero-finder" aria-label="Find a jam night">
            <div className="finder-row">
              <span className="finder-label">Cafe</span>
              <div className="finder-cafe">
                <span className="finder-cafe-icon" aria-hidden="true">
                  <MapPin size={16} />
                </span>
                <div>
                  <strong>The Ragam Cafe — Sahakara Nagar</strong>
                  <span>Bengaluru · Live jam nights &amp; dining</span>
                </div>
              </div>
            </div>

            <div className="finder-row">
              <span className="finder-label">Night</span>
              <div className="finder-nights">
                <button
                  type="button"
                  className="finder-nav"
                  onClick={() => setDayWindow((w) => Math.max(0, w - 1))}
                  disabled={dayWindow === 0}
                  aria-label="Previous dates"
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="finder-days" role="tablist" aria-label="Select night">
                  {visibleDays.map((d) => {
                    const isSelected = d.offset === selectedDay
                    return (
                      <button
                        key={d.offset}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        className={`finder-day ${isSelected ? 'active' : ''}`}
                        onClick={() => setSelectedDay(d.offset)}
                      >
                        <small>{d.topLabel}</small>
                        <strong>{d.dayNum}</strong>
                        <span>{d.month}</span>
                      </button>
                    )
                  })}
                </div>
                <button
                  type="button"
                  className="finder-nav"
                  onClick={() => setDayWindow((w) => Math.min(days.length - 7, w + 1))}
                  disabled={dayWindow >= days.length - 7}
                  aria-label="Next dates"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="finder-footer">
              <button
                type="button"
                className="btn btn-primary"
                onClick={jumpToDay}
              >
                See {selectedCount} {selectedCount === 1 ? 'show' : 'shows'} {activeDay.ctaLabel}
              </button>
              <span className="finder-alt">
                Not here for the music?{' '}
                <a href="#reserve" onClick={(e) => { e.preventDefault(); scrollToId('reserve') }}>
                  Book a table
                </a>{' '}
                or{' '}
                <a href="#events" onClick={(e) => { e.preventDefault(); scrollToId('events') }}>
                  plan a celebration
                </a>
              </span>
            </div>
          </div>

          <div className="hero-stats">
            {HERO_STATS.map((s) => (
              <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>
            ))}
          </div>
        </div>

        <div className="hero-screen-card is-playing">
          {hasVideo ? (
            <video
              src={HERO_SCREENING.videoUrl}
              poster={IMAGES.hero}
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            scenes.map((s, i) => (
              <img
                key={s.src}
                src={s.src}
                alt={s.alt}
                className={`hero-slide ${i === scene ? 'active' : ''}`}
                fetchPriority={i === 0 ? 'high' : 'auto'}
              />
            ))
          )}

          {nextShow && (
            <button type="button" className="hero-next-card" onClick={jumpToNext}>
              <div>
                <span className="next-eyebrow">Next jam night · starts {nextShow.countdown}</span>
                <strong>{nextShow.dayLabel}, {nextShow.show.time}</strong>
                <span className="next-sub">{nextShow.show.category} at Sahakara Nagar</span>
              </div>
              <span className="next-arrow" aria-hidden="true">
                <ArrowRight size={18} />
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
