import { CalendarCheck, Award, Eye, Target, UserCheck } from 'lucide-react';
import { ABOUT_CONTENT, DOCTORS_TEAM } from '../data/clinicData';
import './AboutPage.css';

export default function AboutPage({ onOpenAppointment }) {
  return (
    <div className="about-page">
      {/* Page Header */}
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">About Us</span>
          <h1>{ABOUT_CONTENT.title}</h1>
          <p>{ABOUT_CONTENT.subtitle}</p>
        </div>
      </section>

      {/* Dr. Anupriya Biography & Clinic History */}
      <section className="section">
        <div className="container about-bio-grid">
          <div className="about-portrait-wrap">
            <div className="about-portrait-frame">
              <img
                src="/images/dr-anupriya.jpg"
                alt="Dr. Anupriya, Founder of Sakthi Dental Clinic, Hosur"
                decoding="async"
              />
            </div>
            <div className="about-portrait-caption">
              <Award size={20} />
              <div>
                <strong>Dr. Anupriya</strong>
                <span>Founder &amp; Lead Dentist • Est. 2004 in Hosur</span>
              </div>
            </div>
          </div>

          <div className="about-bio-content">
            <span className="section-badge">Clinic History &amp; Leadership</span>
            <h2>{ABOUT_CONTENT.subtitle}</h2>
            <div className="bio-paragraphs">
              {ABOUT_CONTENT.biography.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div style={{ marginTop: '1.75rem' }}>
              <button type="button" className="btn btn-primary" onClick={() => onOpenAppointment('')}>
                <CalendarCheck size={18} />
                <span>Fix an Appointment</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision & Mission */}
      <section className="section section-lavender">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Purpose &amp; Values</span>
            <h2 className="section-title">Our Vision &amp; Mission</h2>
          </div>

          <div className="vision-mission-grid">
            <article className="vm-card">
              <div className="icon-box lavender">
                <Target size={26} />
              </div>
              <h3>Our Mission</h3>
              <p>{ABOUT_CONTENT.mission}</p>
            </article>

            <article className="vm-card">
              <div className="icon-box pink">
                <Eye size={26} />
              </div>
              <h3>Our Vision</h3>
              <p>{ABOUT_CONTENT.vision}</p>
            </article>
          </div>
        </div>
      </section>

      {/* Team of 9 Doctors */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Specialists</span>
            <h2 className="section-title">Our Team of Doctors</h2>
            <p className="section-subtitle">
              A dedicated team of dental specialists working together to provide comprehensive care under one roof.
            </p>
          </div>

          <div className="doctors-grid">
            {DOCTORS_TEAM.map((doctor) => (
              <article key={doctor.id} className="doctor-card">
                <div className="doctor-avatar" aria-hidden="true">
                  <UserCheck size={24} />
                </div>
                <div className="doctor-info">
                  <h3>{doctor.name}</h3>
                  <span className="doctor-role">{doctor.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
