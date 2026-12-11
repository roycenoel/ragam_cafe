import { Phone } from 'lucide-react'
import { CONTACT, NAV_LINKS } from '../data'
import { FacebookIcon, InstagramIcon, YoutubeIcon, scrollToId } from './common'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <img src="/logo.png" alt="The Ragam Cafe" />
          <span className="tagline">Good Food. Great Moments.</span>
        </div>
        <nav className="footer-links" aria-label="Footer">
          {NAV_LINKS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollToId(id) }}>
              {label}
            </a>
          ))}
        </nav>
        <a className="footer-phone" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>
          <Phone size={20} /> {CONTACT.phone}
        </a>
        <div className="footer-social">
          <a href={CONTACT.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
          <a href={CONTACT.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
          <a href={CONTACT.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><YoutubeIcon /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} The Ragam Cafe. All rights reserved.</span>
          <span>Made with ♥ in Bangalore</span>
        </div>
      </div>
    </footer>
  )
}
