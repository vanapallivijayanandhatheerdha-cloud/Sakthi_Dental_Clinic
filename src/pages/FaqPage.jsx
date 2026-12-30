import { useState } from 'react';
import { ChevronDown, HelpCircle, CalendarCheck } from 'lucide-react';
import { FAQ_LIST } from '../data/faqData';
import './FaqPage.css';

export default function FaqPage({ onOpenAppointment }) {
  const [openId, setOpenId] = useState(1);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="faq-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">Patient Guide</span>
          <h1>Frequently Asked Questions (FAQs)</h1>
          <p>
            Clear answers to common questions about dental treatments, preventive care, braces, implants, and oral hygiene.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container faq-container">
          <div className="faq-list">
            {FAQ_LIST.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span className="faq-q-wrap">
                      <span className="faq-num">{String(item.id).padStart(2, '0')}</span>
                      <span className="faq-question">{item.question}</span>
                    </span>
                    <ChevronDown size={20} className="faq-chevron" />
                  </button>
                  <div
                    id={`faq-answer-${item.id}`}
                    className="faq-panel"
                    role="region"
                    hidden={!isOpen}
                  >
                    <p>{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="faq-cta-box">
            <div className="icon-box pink">
              <HelpCircle size={26} />
            </div>
            <div>
              <h3>Still have a dental question?</h3>
              <p>Our doctors are happy to guide you in person or over a consultation.</p>
            </div>
            <button type="button" className="btn btn-primary" onClick={() => onOpenAppointment('')}>
              <CalendarCheck size={18} />
              <span>Fix an Appointment</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
