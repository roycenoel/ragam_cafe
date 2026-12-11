import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Specialities from './components/Specialities'
import SignatureDishes from './components/SignatureDishes'
import MenuSection from './components/MenuSection'
import Offers from './components/Offers'
import About from './components/About'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Events from './components/Events'
import Location from './components/Location'
import Footer from './components/Footer'
import { WhatsAppIcon } from './components/common'
import { whatsappLink } from './data'

export default function App() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })

    // Fade-in sections as they enter the viewport
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('visible'), io.unobserve(e.target))),
      { threshold: 0.08 }
    )
    document.querySelectorAll('.section').forEach((el) => {
      el.classList.add('reveal')
      io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Specialities />
        <SignatureDishes />
        <MenuSection />
        <Offers />
        <About />
        <Gallery />
        <Reviews />
        <Events />
        <Location />
      </main>
      <Footer />

      <a
        className="whatsapp-float"
        href={whatsappLink("Hello The Ragam Cafe! I'd like to make an enquiry.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon width={28} height={28} />
      </a>
      <button
        className={`to-top ${showTop ? 'show' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>
    </>
  )
}
