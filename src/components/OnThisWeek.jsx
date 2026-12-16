import { useMemo, useState } from 'react'
import { UtensilsCrossed } from 'lucide-react'
import { VISIT_OPTIONS, WEEK_FILTERS, WEEK_SHOWS, buildCalendarDays } from '../data'
import { Icon, scrollToId } from './common'
import SeatBooking from './SeatBooking'
import TableBooking from './TableBooking'
import CelebrationBooking from './CelebrationBooking'

export default function OnThisWeek({ filter, setFilter, selectedDay, setSelectedDay }) {
  const days = useMemo(() => buildCalendarDays(), [])
  const [copiedId, setCopiedId] = useState(null)
  const [bookingShow, setBookingShow] = useState(null)
  const [tableBookingOpen, setTableBookingOpen] = useState(false)
  const [celebrationOpen, setCelebrationOpen] = useState(false)

  const filteredShows = useMemo(
    () => WEEK_SHOWS.filter((s) => filter === WEEK_FILTERS[0] || s.category === filter),
    [filter]
  )

  const dayShows = useMemo(
    () => filteredShows.filter((s) => s.dayOffset === selectedDay),
    [filteredShows, selectedDay]
  )

  const handleFilter = (f) => {
    setFilter(f)
    const matching = WEEK_SHOWS.filter((s) => f === WEEK_FILTERS[0] || s.category === f)
    if (!matching.some((s) => s.dayOffset === selectedDay) && matching.length) {
      setSelectedDay(matching[0].dayOffset)
    }
  }

  const handleShare = async (show) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#on-this-week`
    try {
      if (navigator.share) {
        await navigator.share({ title: show.title, text: `${show.time} · ${show.title}`, url: shareUrl })
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${show.title} (${show.time}) — ${shareUrl}`)
      }
      setCopiedId(show.id)
      setTimeout(() => setCopiedId((prev) => (prev === show.id ? null : prev)), 2000)
    } catch {
      // User dismissed share sheet
    }
  }

  const activeDay = days.find((d) => d.offset === selectedDay) || days[0]

  return (
    <section id="on-this-week" className="section alt week-section">
      <div className="container">
        <div className="week-head">
          <div className="week-intro">
            <h2>On this week</h2>
            <p>
              Each session runs 1 hour 50 minutes, with 1 hour of live jamming in the middle of it.
              Seats are limited, and weekends go first.
            </p>
          </div>

          <div className="week-filters" role="tablist" aria-label="Filter jam sessions">
            {WEEK_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                className={`week-pill ${filter === f ? 'active' : ''}`}
                onClick={() => handleFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="week-dates" role="tablist" aria-label="Choose a day">
          {days.map((d) => {
            const count = filteredShows.filter((s) => s.dayOffset === d.offset).length
            const isActive = d.offset === selectedDay
            return (
              <button
                key={d.offset}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`date-tile ${isActive ? 'active' : ''} ${count === 0 ? 'empty' : ''}`}
                onClick={() => setSelectedDay(d.offset)}
              >
                <span className="date-top">{d.topLabel}</span>
                <strong className="date-num">{d.dayNum}</strong>
                <span className="date-month">{d.month}</span>
                <span className="date-count">
                  {count} {count === 1 ? 'show' : 'shows'}
                </span>
              </button>
            )
          })}
        </div>

        {dayShows.length ? (
          <div className="ticket-grid">
            {dayShows.map((show) => (
              <article key={show.id} className="ticket-card">
                <div className="ticket-main">
                  <div className="ticket-photo">
                    <img src={show.image} alt={show.title} loading="lazy" />
                  </div>
                  <div className="ticket-info">
                    <div className="ticket-time">
                      <strong>{show.time}</strong>
                      <span>{activeDay.topLabel}</span>
                    </div>
                    <h3>{show.title}</h3>
                    <button type="button" className="ticket-share" onClick={() => handleShare(show)}>
                      {copiedId === show.id ? 'Link copied!' : 'Share'}
                    </button>
                    <p className="ticket-desc">{show.details}</p>
                    <p className="ticket-food">
                      <UtensilsCrossed size={14} /> {show.foodNote}
                    </p>
                  </div>
                </div>

                <div className="ticket-stub">
                  <div>
                    <strong className="ticket-price">₹{show.price}</strong>
                    <span className="ticket-unit">a seat</span>
                  </div>
                  <span className="ticket-status">{show.status}</span>
                  <span className="ticket-booked">{show.booked} already booked</span>
                  <button type="button" className="ticket-cta" onClick={() => setBookingShow(show)}>
                    Book seats
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="week-empty">
            <p>No {filter.toLowerCase()} shows scheduled for {activeDay.fullLabel}.</p>
            <button type="button" className="week-pill active" onClick={() => setFilter(WEEK_FILTERS[0])}>
              Show all sessions
            </button>
          </div>
        )}

        <div className="visit-options">
          {VISIT_OPTIONS.map((opt) => (
            <article key={opt.id} className="visit-card">
              <span className="visit-icon">
                <Icon name={opt.icon} size={24} strokeWidth={1.7} />
              </span>
              <h3>{opt.title}</h3>
              <p>{opt.desc}</p>
              <span className="visit-highlight">{opt.highlight}</span>
              <button
                type="button"
                className={`btn ${opt.primary ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => {
                  if (opt.id === 'table-only') setTableBookingOpen(true)
                  else if (opt.id === 'celebration') setCelebrationOpen(true)
                  else scrollToId(opt.target)
                }}
              >
                {opt.cta}
              </button>
            </article>
          ))}
        </div>
      </div>

      {bookingShow && (
        <SeatBooking show={bookingShow} onClose={() => setBookingShow(null)} />
      )}
      {tableBookingOpen && (
        <TableBooking onClose={() => setTableBookingOpen(false)} />
      )}
      {celebrationOpen && (
        <CelebrationBooking onClose={() => setCelebrationOpen(false)} />
      )}
    </section>
  )
}
