import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import logoMark from '../../assets/images/logo-mark.png'
import './Navbar.css'

const navLinks = [
  { label: 'Members', href: '#community' },
  { label: 'Trainers', href: '#network' },
  { label: 'For Gyms', href: '#network' },
  { label: 'How It Works', href: '#consistency-loop' },
  { label: 'About', href: '#network' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="pq-navbar">
      <div className="pq-navbar__inner">
        <a className="pq-navbar__brand" href="/" aria-label="PQ FIT home" onClick={closeMenu}>
          <span className="pq-navbar__logo-shell" aria-hidden="true">
            <img className="pq-navbar__logo-mark" src={logoMark} alt="" />
          </span>
          <span className="pq-navbar__wordmark">PQFIT</span>
        </a>

        <nav className="pq-navbar__links" aria-label="Primary navigation">
          {navLinks.map(({ label, href }) => (
            <a key={label} className="pq-navbar__link" href={href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="pq-navbar__actions">
          <a className="pq-navbar__login" href="/">
            Log In
          </a>
          <a className="pq-navbar__join" href="/">
            <span>Join the Club</span>
            <span className="pq-navbar__join-icon" aria-hidden="true">
              <ArrowRight size={15} strokeWidth={2.3} />
            </span>
          </a>
        </div>

        <button
          type="button"
          className="pq-navbar__menu-toggle"
          aria-expanded={isOpen}
          aria-controls="pq-mobile-nav"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="pq-mobile-nav"
            className="pq-navbar__mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
          >
            <nav className="pq-navbar__mobile-links" aria-label="Mobile navigation">
              {navLinks.map(({ label, href }) => (
                <a key={label} className="pq-navbar__mobile-link" href={href} onClick={closeMenu}>
                  {label}
                </a>
              ))}
              <a className="pq-navbar__mobile-link pq-navbar__mobile-link--login" href="/" onClick={closeMenu}>
                Log In
              </a>
              <a className="pq-navbar__mobile-join" href="/" onClick={closeMenu}>
                <span>Join the Club</span>
                <span className="pq-navbar__join-icon" aria-hidden="true">
                  <ArrowRight size={15} strokeWidth={2.3} />
                </span>
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
