import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, CalendarCheck, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import './Navbar.css';

export default function Navbar({ onOpenAppointment }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/treatments', label: 'Treatments' },
    { to: '/faq', label: 'FAQ' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header className={`navbar-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" aria-label="Sakthi Dental Clinic Home">
          <span className="brand-logo" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="12" fill="url(#navLogoGrad)" />
              <path
                d="M14 11.5C10.5 11.5 8.2 14.3 8.2 18C8.2 23 11.5 30 14.3 30C16.2 30 17 25.5 18.6 24.3C19.4 23.7 20.6 23.7 21.4 24.3C23 25.5 23.8 30 25.7 30C28.5 30 31.8 23 31.8 18C31.8 14.3 29.5 11.5 26 11.5C23.5 11.5 22 12.9 20 12.9C18 12.9 16.5 11.5 14 11.5Z"
                fill="#FFFFFF"
              />
              <defs>
                <linearGradient id="navLogoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6D4AFF" />
                  <stop offset="1" stopColor="#EC4899" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-name">{CLINIC_INFO.name}</span>
            <span className="brand-sub">{CLINIC_INFO.city}</span>
          </span>
        </Link>

        <nav className="navbar-links" aria-label="Main navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          <a href={`tel:${CLINIC_INFO.phones[0].replace(/\s+/g, '')}`} className="nav-phone-pill" title="Call Clinic">
            <Phone size={15} />
            <span>{CLINIC_INFO.phones[0]}</span>
          </a>
          <button type="button" className="btn btn-primary btn-sm" onClick={onOpenAppointment}>
            <CalendarCheck size={16} />
            <span>Fix an Appointment</span>
          </button>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="mobile-nav-list" aria-label="Mobile navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/privacy-policy"
            className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
          >
            Privacy Policy
          </NavLink>
        </nav>
        <div className="mobile-drawer-footer">
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={() => {
              setMenuOpen(false);
              onOpenAppointment();
            }}
          >
            <CalendarCheck size={18} />
            <span>Fix an Appointment</span>
          </button>
        </div>
      </div>
    </header>
  );
}
