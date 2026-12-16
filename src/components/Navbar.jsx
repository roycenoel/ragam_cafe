import { useEffect, useState } from 'react'
import { CalendarDays, Menu as MenuIcon, X } from 'lucide-react'
import { NAV_LINKS } from '../data'
import { scrollToId } from './common'

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const y = window.scrollY + 140
      let current = 'home'
      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" className="nav-logo" onClick={go('home')} aria-label="The Ragam Cafe home">
          <img src="/logo.png" alt="The Ragam Cafe" />
        </a>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main">
          {NAV_LINKS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={go(id)}>
              {label}
            </a>
          ))}
          <a href="#reserve" className="btn btn-primary nav-cta-mobile" onClick={go('reserve')}>
            <CalendarDays size={16} /> Book a jam night
          </a>
        </nav>

        <a href="#reserve" className="btn btn-primary nav-cta" onClick={go('reserve')}>
          <CalendarDays size={16} /> Book a jam night
        </a>

        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>
    </header>
  )
}
