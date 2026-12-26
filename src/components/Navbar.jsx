import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Process', href: '#process' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-mark">{PROFILE.initials}</span>
          <span className="brand-name">
            {PROFILE.firstName}
            <span className="brand-dot">.</span>
          </span>
        </a>

        <nav className="navbar-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="navbar-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <a href="#contact" className="btn btn-accent navbar-cta">
            Let&rsquo;s Talk
          </a>

          <button
            type="button"
            className="navbar-menu-btn"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className={mobileMenuOpen ? 'burger-line open' : 'burger-line'} />
            <span className={mobileMenuOpen ? 'burger-line open' : 'burger-line'} />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="navbar-mobile-menu" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar-mobile-link"
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn btn-accent navbar-mobile-cta"
            onClick={closeMenu}
          >
            Let&rsquo;s Talk
          </a>
        </nav>
      )}
    </header>
  );
}