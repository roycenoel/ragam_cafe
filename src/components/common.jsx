import {
  Briefcase, CakeSlice, ChefHat, Circle, Clock, Coffee, Gift, Heart, Music, PartyPopper,
  Soup, Star, StarHalf, Sun, Users, Utensils, UtensilsCrossed,
} from 'lucide-react'

// Icons referenced by name from data.js — add new ones here
const ICONS = { Briefcase, CakeSlice, ChefHat, Clock, Coffee, Gift, Heart, Music, PartyPopper, Soup, Sun, Users, Utensils, UtensilsCrossed }

export function Icon({ name, ...props }) {
  const Cmp = ICONS[name] || Circle
  return <Cmp {...props} />
}

export function SectionTitle({ eyebrow, before, highlight, after, subtitle, align = 'center' }) {
  return (
    <div className={`section-title ${align}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>
        {align === 'center' && <span className="rule" aria-hidden="true" />}
        <span>
          {before} {highlight && <em>{highlight}</em>} {after}
        </span>
        {align === 'center' && <span className="rule" aria-hidden="true" />}
      </h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}

export function Stars({ rating, size = 15 }) {
  return (
    <span className="stars" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) =>
        rating >= i ? (
          <Star key={i} size={size} fill="currentColor" />
        ) : rating >= i - 0.5 ? (
          <span key={i} className="half-star">
            <Star size={size} className="bg" />
            <StarHalf size={size} fill="currentColor" className="fg" />
          </span>
        ) : (
          <Star key={i} size={size} className="bg" />
        )
      )}
    </span>
  )
}

export function VegMark({ veg }) {
  return (
    <span className={`veg-mark ${veg ? 'veg' : 'nonveg'}`} title={veg ? 'Vegetarian' : 'Non-vegetarian'}>
      <span />
    </span>
  )
}

export const scrollToId = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/* Brand icons (not shipped with lucide) */
export const InstagramIcon = (p) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)
export const FacebookIcon = (p) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...p}>
    <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.7V14h2.7v8h3.1z" />
  </svg>
)
export const YoutubeIcon = (p) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...p}>
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" />
  </svg>
)
export const WhatsAppIcon = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" {...p}>
    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.7 0-3.4-.5-4.9-1.3l-.4-.2-3.6.9 1-3.5-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.7 17.8L0 24l6.3-1.7A11.8 11.8 0 0 0 24 12c0-3.2-1.2-6.1-3.6-8.4z" />
  </svg>
)
