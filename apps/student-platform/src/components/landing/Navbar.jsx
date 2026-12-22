import { useState } from 'react'
import { Link } from 'react-router'
import styles from './Navbar.module.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className={styles.navbar}>
      <div className={`app-container ${styles.container}`}>
        <Link to="/" className={styles.brand} onClick={closeMenu}>
          Mind Developers
        </Link>

        <div className={styles.links}>
          <Link to="/">Home</Link>
          <a href="#courses">Explore Courses</a>
          <a href="#mind-ai">Mind AI</a>
        </div>

        <Link to="/login" className={styles.cta}>
          Get Started
        </Link>

        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <i
            className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'}`}
            aria-hidden="true"
          ></i>
        </button>

        <div
          id="mobile-navigation"
          className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        >
          <Link to="/" onClick={closeMenu}>Home</Link>
          <a href="#courses" onClick={closeMenu}>Explore Courses</a>
          <a href="#mind-ai" onClick={closeMenu}>Mind AI</a>

          <Link
            to="/login"
            className={styles.mobileCta}
            onClick={closeMenu}
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar