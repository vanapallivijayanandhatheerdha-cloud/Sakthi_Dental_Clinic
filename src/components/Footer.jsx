import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Clock, Instagram, Facebook, Youtube } from 'lucide-react';
import { CLINIC_INFO, CORE_TREATMENTS } from '../data/clinicData';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {/* Column 1: Brand & Contact Info */}
        <div className="footer-col footer-brand-col">
          <Link to="/" className="footer-brand">
            <span className="footer-brand-name">{CLINIC_INFO.name}</span>
            <span className="footer-brand-city">{CLINIC_INFO.city}</span>
          </Link>
          <p className="footer-desc">
            {CLINIC_INFO.tagline}. Compassionate, modern dental care in a warm and welcoming environment.
          </p>
          <ul className="footer-contact-list">
            <li>
              <MapPin size={17} className="footer-icon" />
              <span>{CLINIC_INFO.address}</span>
            </li>
            <li>
              <Mail size={17} className="footer-icon" />
              <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
            </li>
            <li>
              <Phone size={17} className="footer-icon" />
              <span>
                <a href="tel:+919862890897">+91 9862890897</a> /{' '}
                <a href="tel:+919363298118">+91 9363298118</a>
              </span>
            </li>
            <li>
              <Clock size={17} className="footer-icon" />
              <span>
                <strong>{CLINIC_INFO.timings}</strong>
              </span>
            </li>
          </ul>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/treatments">Treatments</Link>
            </li>
            <li>
              <Link to="/faq">FAQs</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Key Treatments */}
        <div className="footer-col">
          <h3 className="footer-heading">Key Treatments</h3>
          <ul className="footer-links">
            {CORE_TREATMENTS.map((treatment) => (
              <li key={treatment.id}>
                <Link to="/treatments">{treatment.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Connect With Us */}
        <div className="footer-col">
          <h3 className="footer-heading">Follow Us</h3>
          <p className="footer-social-text">
            Stay connected for oral health tips, clinic updates, and community awareness programs.
          </p>
          <div className="footer-socials">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="social-btn instagram"
            >
              <Instagram size={19} />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="social-btn facebook"
            >
              <Facebook size={19} />
            </a>
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="social-btn youtube"
            >
              <Youtube size={19} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            &copy; {new Date().getFullYear()} {CLINIC_INFO.name}, {CLINIC_INFO.city}. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/contact">Book an Appointment</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
