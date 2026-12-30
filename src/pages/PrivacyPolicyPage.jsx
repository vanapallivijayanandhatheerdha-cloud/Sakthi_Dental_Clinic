import { MapPin, Mail, Phone, ShieldCheck } from 'lucide-react';
import { PRIVACY_POLICY } from '../data/privacyData';
import { CLINIC_INFO } from '../data/clinicData';
import './PrivacyPolicyPage.css';

export default function PrivacyPolicyPage() {
  return (
    <div className="privacy-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">Legal &amp; Trust</span>
          <h1>Privacy Policy</h1>
          <p>{PRIVACY_POLICY.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container privacy-container">
          <div className="privacy-card">
            <div className="privacy-top-note">
              <ShieldCheck size={20} />
              <span>Sakthi Dental Clinic, Hosur — Patient &amp; Visitor Privacy Commitment</span>
            </div>

            {PRIVACY_POLICY.sections.map((section) => (
              <section key={section.number} className="privacy-section">
                <h2>
                  {section.number}. {section.title}
                </h2>

                {section.paragraphs?.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}

                {section.bullets && (
                  <ul className="privacy-bullets">
                    {section.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}

                {section.subgroups?.map((sub, idx) => (
                  <div key={idx} className="privacy-subgroup">
                    <h3>{sub.heading}</h3>
                    <ul className="privacy-bullets">
                      {sub.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}

                {section.afterParagraphs?.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}

                {section.afterBullets && (
                  <ul className="privacy-bullets">
                    {section.afterBullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}

                {section.isContact && (
                  <ul className="privacy-contact-list">
                    <li>
                      <MapPin size={18} />
                      <span>
                        <strong>Address:</strong> {CLINIC_INFO.address}
                      </span>
                    </li>
                    <li>
                      <Mail size={18} />
                      <span>
                        <strong>Email:</strong>{' '}
                        <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
                      </span>
                    </li>
                    <li>
                      <Phone size={18} />
                      <span>
                        <strong>Phone:</strong> {CLINIC_INFO.phoneDisplay}
                      </span>
                    </li>
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
