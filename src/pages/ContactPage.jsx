import { useState } from 'react';
import { MapPin, Mail, Phone, Clock, CheckCircle2, Send, ExternalLink } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import './ContactPage.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Name is required.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone Number is required.';
    } else if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid phone number (at least 10 digits).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({ name: '', email: '', phone: '', message: '' });
    setErrors({});
  };

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">Get in Touch</span>
          <h1>Contact Sakthi Dental Clinic</h1>
          <p>
            Have questions, want to book an appointment, or need directions to our clinic in Hosur? Reach out to us anytime.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-two-col">
          {/* Left Side: Contact Form */}
          <div className="contact-form-card">
            <h2>We would love to hear from you</h2>
            <p className="contact-form-lead">
              Fill out the form below and our team will get back to you promptly.
            </p>

            {submitted ? (
              <div className="contact-success-box" role="status">
                <div className="contact-success-icon">
                  <CheckCircle2 size={38} />
                </div>
                <h3>Thank You for Reaching Out!</h3>
                <p>
                  We have received your message, <strong>{formData.name}</strong>. Our clinic team will contact you at{' '}
                  <strong>{formData.phone}</strong> or <strong>{formData.email}</strong> shortly.
                </p>
                <button type="button" className="btn btn-secondary" onClick={handleReset}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="contact-name">
                    Name <span className="req">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <span className="error-msg">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">
                    Email <span className="req">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="error-msg">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-phone">
                    Phone Number <span className="req">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="+91 98XXXXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <span className="error-msg">{errors.phone}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Your Message</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Tell us how we can help you (optional)"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-primary contact-submit-btn">
                  <Send size={17} />
                  <span>Submit</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Side: Reach Us */}
          <div className="contact-info-col">
            <div className="reach-us-card">
              <h2>Reach us</h2>
              <ul className="reach-us-list">
                <li>
                  <div className="icon-box lavender">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <span className="info-label">Address</span>
                    <p>{CLINIC_INFO.address}</p>
                  </div>
                </li>

                <li>
                  <div className="icon-box pink">
                    <Mail size={22} />
                  </div>
                  <div>
                    <span className="info-label">Email</span>
                    <p>
                      <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
                    </p>
                  </div>
                </li>

                <li>
                  <div className="icon-box blue">
                    <Phone size={22} />
                  </div>
                  <div>
                    <span className="info-label">Phone</span>
                    <p>
                      <a href="tel:+919862890897">+91 9862890897</a> /{' '}
                      <a href="tel:+919363298118">+91 9363298118</a>
                    </p>
                  </div>
                </li>

                <li>
                  <div className="icon-box lavender">
                    <Clock size={22} />
                  </div>
                  <div>
                    <span className="info-label">Timings</span>
                    <p>
                      <strong>{CLINIC_INFO.timings}</strong>
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Map / Location Section */}
            <div className="map-card">
              <div className="map-header">
                <h3>Clinic Location — Hosur</h3>
                <a
                  href="https://maps.google.com/?q=B2/8,+SBM+Layout,+Anthivadi,+Hosur,+Tamil+Nadu+635109,+India"
                  target="_blank"
                  rel="noreferrer"
                  className="map-ext-link"
                >
                  Open in Maps <ExternalLink size={14} />
                </a>
              </div>
              <div className="map-embed-wrap">
                <iframe
                  title="Sakthi Dental Clinic Location Map - Anthivadi, Hosur"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=77.8100%2C12.7250%2C77.8450%2C12.7520&layer=mapnik"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
