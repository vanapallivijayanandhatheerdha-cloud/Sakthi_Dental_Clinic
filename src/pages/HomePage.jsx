import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  PhoneCall,
  ShieldCheck,
  Stethoscope,
  HeartHandshake,
  Cpu,
  ShieldPlus,
  Smile,
  Sparkles,
  Droplets,
  Sun,
  AlignCenter,
  ArrowRight,
  Quote,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Car,
  Clock,
  Navigation,
  Accessibility,
  Heart,
} from 'lucide-react';
import {
  HERO_CONTENT,
  ASSURANCE_BANNER,
  WHY_CHOOSE_PILLARS,
  CORE_TREATMENTS,
  TESTIMONIALS,
  CLINIC_FACILITIES,
  CLINIC_INFO,
} from '../data/clinicData';
import './HomePage.css';

const ICON_MAP = {
  ShieldCheck,
  Stethoscope,
  HeartHandshake,
  Cpu,
  ShieldPlus,
  Smile,
  Sparkles,
  Droplets,
  Sun,
  AlignCenter,
  MapPin,
  Car,
  Clock,
  Navigation,
  Accessibility,
};

export default function HomePage({ onOpenAppointment }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content animate-fade-up">
            <span className="hero-pill">
              <Heart size={15} />
              <span>Trusted Healthcare in {CLINIC_INFO.city}</span>
            </span>
            <h1 className="hero-title">{HERO_CONTENT.headline}</h1>
            <p className="hero-subtext">{HERO_CONTENT.subtext}</p>
            <div className="hero-ctas">
              <button type="button" className="btn btn-primary" onClick={() => onOpenAppointment('')}>
                <CalendarCheck size={18} />
                <span>{HERO_CONTENT.primaryCta}</span>
              </button>
              <a href="tel:+919862890897" className="btn btn-soft-pink">
                <PhoneCall size={18} />
                <span>{HERO_CONTENT.secondaryCta}</span>
              </a>
            </div>
            <div className="hero-meta">
              <div className="hero-meta-item">
                <Clock size={16} />
                <span>{CLINIC_INFO.facilitiesTimings}</span>
              </div>
              <div className="hero-meta-item">
                <MapPin size={16} />
                <span>Anthivadi, Hosur</span>
              </div>
            </div>
          </div>

          <div className="hero-visual animate-fade-up">
            <div className="hero-image-frame">
              <img
                src="/images/hero-clinic.jpg"
                alt="Friendly dentist consulting with mother and child at Sakthi Dental Clinic"
                className="hero-image"
                decoding="async"
                fetchPriority="high"
              />
            </div>
            <div className="hero-floating-card">
              <div className="icon-box lavender">
                <ShieldCheck size={22} />
              </div>
              <div>
                <strong>Women &amp; Children Friendly</strong>
                <span>Gentle, personalized care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Welcome / Assurance Banner */}
      <section className="assurance-section">
        <div className="container">
          <div className="assurance-banner">
            <div className="assurance-content">
              <span className="assurance-tag">Welcome to {CLINIC_INFO.name}</span>
              <h2>{ASSURANCE_BANNER.line1}</h2>
              <p className="assurance-lead">{ASSURANCE_BANNER.line2}</p>
              <div className="assurance-actions">
                <button type="button" className="btn btn-secondary" onClick={() => onOpenAppointment('')}>
                  Book Your Visit
                </button>
                <Link to="/about" className="assurance-link">
                  Meet Dr. Anupriya &amp; Team <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className="assurance-media">
              <img
                src="/images/assurance-banner.jpg"
                alt="Modern, hygienic dental treatment suite at Sakthi Dental Clinic"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Choose Sakthi Dental Clinic */}
      <section className="section section-lavender">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Philosophy</span>
            <h2 className="section-title">Why Choose Sakthi Dental Clinic?</h2>
            <p className="section-subtitle">
              Combining compassionate care with modern dentistry so every member of your family feels comfortable and confident.
            </p>
          </div>

          <div className="pillars-grid">
            {WHY_CHOOSE_PILLARS.map((pillar) => {
              const IconComp = ICON_MAP[pillar.icon] || ShieldCheck;
              return (
                <article key={pillar.id} className="pillar-card">
                  <div className={`icon-box ${pillar.accent}`}>
                    <IconComp size={24} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Core Treatments — Explore Our Services */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Core Treatments</span>
            <h2 className="section-title">Explore Our Services</h2>
            <p className="section-subtitle">
              Comprehensive dental solutions tailored for women, children, and families under one roof.
            </p>
          </div>

          <div className="core-treatments-grid">
            {CORE_TREATMENTS.map((item) => {
              const IconComp = ICON_MAP[item.icon] || Sparkles;
              return (
                <article key={item.id} className="core-treatment-card">
                  <div className={`icon-box ${item.accent}`}>
                    <IconComp size={24} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <Link to="/treatments" className="card-inline-link">
                    Learn more <ArrowRight size={15} />
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="section-cta-wrap">
            <Link to="/treatments" className="btn btn-primary">
              <span>View Full List of Treatments</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Testimonials — What Our Patients Say */}
      <section className="section section-pastel">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Patient Stories</span>
            <h2 className="section-title">What Our Patients Say</h2>
            <p className="section-subtitle">
              Real words from families and patients who trust us with their smiles.
            </p>
          </div>

          {/* Interactive Featured Carousel for Mobile/Focus + Grid on Desktop */}
          <div className="testimonials-featured">
            <button
              type="button"
              className="carousel-btn"
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="featured-quote-card">
              <Quote size={34} className="quote-mark" />
              <blockquote>“{TESTIMONIALS[activeTestimonial].quote}”</blockquote>
              <div className="quote-author">
                <strong>{TESTIMONIALS[activeTestimonial].author}</strong>
                <span>{TESTIMONIALS[activeTestimonial].treatment}</span>
              </div>
              <div className="carousel-dots" role="tablist" aria-label="Select testimonial">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeTestimonial}
                    aria-label={`Testimonial from ${t.author}`}
                    className={`dot ${idx === activeTestimonial ? 'active' : ''}`}
                    onClick={() => setActiveTestimonial(idx)}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              className="carousel-btn"
              onClick={nextTestimonial}
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((item, idx) => (
              <article
                key={item.id}
                className={`testimonial-card ${idx === activeTestimonial ? 'highlighted' : ''}`}
                onClick={() => setActiveTestimonial(idx)}
              >
                <Quote size={22} className="card-quote-icon" />
                <p className="testimonial-text">“{item.quote}”</p>
                <div className="testimonial-footer">
                  <span className="author-avatar">{item.author.charAt(0)}</span>
                  <div>
                    <div className="author-name">{item.author}</div>
                    <div className="author-role">{item.treatment}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Clinic Highlights / Amenities */}
      <section className="section">
        <div className="container facilities-layout">
          <div className="facilities-media">
            <img
              src="/images/family-smile.jpg"
              alt="Happy mother and daughter smiling after visiting Sakthi Dental Clinic"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="facilities-content">
            <span className="section-badge">Patient Comfort</span>
            <h2 className="section-title">Clinic Facilities</h2>
            <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
              Designed for effortless access and comfort for patients of all ages, guardians, and senior citizens.
            </p>
            <ul className="facilities-list">
              {CLINIC_FACILITIES.map((facility) => {
                const IconComp = ICON_MAP[facility.icon] || MapPin;
                return (
                  <li key={facility.id} className="facility-item">
                    <span className="facility-icon">
                      <IconComp size={20} />
                    </span>
                    <span className="facility-label">{facility.label}</span>
                  </li>
                );
              })}
            </ul>
            <div style={{ marginTop: '2rem' }}>
              <button type="button" className="btn btn-primary" onClick={() => onOpenAppointment('')}>
                <CalendarCheck size={18} />
                <span>Fix an Appointment</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
