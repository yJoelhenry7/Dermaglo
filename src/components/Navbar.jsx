import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useNavigation } from '../context/NavigationContext';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  ['Home', '#home'],
  ['Services', '#services'],
  ['About Us', '#why-us'],
  ['Reviews', '#reviews'],
  ['Contact', '#contact'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { bookingOnly } = useNavigation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className="container">
        <div className={styles.inner}>
          {/* Logo */}
          <Link to="/" className={styles.logo}>
            <img src="/logo.png" alt="Derma Glo" className={styles.logoImg} />
            <div className={styles.logoText}>
              <span className={styles.brand}>Lasya's Derma Glo</span>
              <span className={styles.tagline}>Advanced Skin Health</span>
            </div>
          </Link>

          {/* Nav links */}
          <nav>
            <ul className={styles.links}>
              {NAV_LINKS.map(([label, href]) => (
                <li key={label}>
                  {bookingOnly ? (
                    <span
                      className={styles.disabledLink}
                      title="Navigation disabled — Booking Mode is active"
                    >
                      {label}
                    </span>
                  ) : (
                    <a href={href}>{label}</a>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA */}
          <div className={styles.right}>
            <Link to="/book" className={`btn-primary ${styles.ctaBtn}`}>
              Book Appointment
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <ul>
            {NAV_LINKS.map(([label, href]) => (
              <li key={label}>
                {bookingOnly ? (
                  <span className={styles.disabledLink}>{label}</span>
                ) : (
                  <a href={href} onClick={closeMenu}>{label}</a>
                )}
              </li>
            ))}
          </ul>
          <Link to="/book" className="btn-primary" onClick={closeMenu}>
            Book Appointment
          </Link>
        </div>
      )}
    </header>
  );
}
