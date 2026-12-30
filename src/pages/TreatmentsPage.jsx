import { useState } from 'react';
import {
  Droplets,
  Sparkles,
  ShieldPlus,
  Smile,
  Layers,
  Zap,
  HeartPulse,
  ShieldAlert,
  Link2,
  Sun,
  Gem,
  Baby,
  Activity,
  AlignCenter,
  ScanFace,
  CalendarCheck,
} from 'lucide-react';
import { TREATMENTS_LIST, TREATMENT_CATEGORIES } from '../data/treatmentsData';
import './TreatmentsPage.css';

const TREATMENT_ICONS = {
  Droplets,
  Sparkles,
  ShieldPlus,
  Smile,
  Layers,
  Zap,
  HeartPulse,
  ShieldAlert,
  Link2,
  Sun,
  Gem,
  Baby,
  Activity,
  AlignCenter,
  ScanFace,
};

export default function TreatmentsPage({ onOpenAppointment }) {
  const [activeCategory, setActiveCategory] = useState('All Treatments');

  const filteredTreatments =
    activeCategory === 'All Treatments'
      ? TREATMENTS_LIST
      : TREATMENTS_LIST.filter((item) => item.category === activeCategory);

  return (
    <div className="treatments-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">Comprehensive Dental Care</span>
          <h1>Our Treatments &amp; Services</h1>
          <p>
            From preventive cleanings and pediatric dentistry to implants, laser care, and clear aligners—explore our full range of specialized dental treatments.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Category Filter Pills */}
          <div className="treatment-filters" role="tablist" aria-label="Filter treatments by category">
            {TREATMENT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="treatments-full-grid">
            {filteredTreatments.map((treatment) => {
              const IconComp = TREATMENT_ICONS[treatment.icon] || Sparkles;
              return (
                <article key={treatment.id} className="treatment-detail-card">
                  <div className="treatment-card-top">
                    <div className={`icon-box ${treatment.accent}`}>
                      <IconComp size={24} />
                    </div>
                    <span className="treatment-cat-tag">{treatment.category}</span>
                  </div>
                  <h2>{treatment.title}</h2>
                  <p>{treatment.description}</p>
                  <div className="treatment-card-footer">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onOpenAppointment(treatment.title)}
                    >
                      <CalendarCheck size={15} />
                      <span>Book Consultation</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
