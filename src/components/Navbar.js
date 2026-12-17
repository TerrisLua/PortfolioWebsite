
import React, { useEffect, useRef, useState } from 'react';
import './Navbar.css';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' }
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const handleOutside = (event) => {
      if (!navRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKey);
    document.addEventListener('pointerdown', handleOutside);

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('pointerdown', handleOutside);
    };

  }, [menuOpen]);

  return (
    <nav
      className="navbar"
      ref={navRef}
      aria-label="Main navigation"
    >

      <div className="navbar-inner">

        {/* Brand */}

        <a
          className="brand"
          href="#home"
          onClick={() => setMenuOpen(false)}
        >
          Terris<span>.</span>
        </a>


        {/* Mobile menu button */}

        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-label={
            menuOpen
              ? 'Close navigation'
              : 'Open navigation'
          }
          aria-expanded={menuOpen}
          aria-controls="portfolio-nav-links"
          onClick={() => setMenuOpen(!menuOpen)}
        >

          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >

            {menuOpen ? (

              <path d="M6 6l12 12M18 6L6 18" />

            ) : (

              <path d="M3 6h18M3 12h18M3 18h18" />

            )}

          </svg>

        </button>


        {/* Navigation links */}

        <div
          id="portfolio-nav-links"
          className={`nav-links ${
            menuOpen ? 'is-open' : ''
          }`}
        >

          <ul>

            {links.map(({ label, href }) => (

              <li key={href}>

                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>

              </li>

            ))}

          </ul>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;
