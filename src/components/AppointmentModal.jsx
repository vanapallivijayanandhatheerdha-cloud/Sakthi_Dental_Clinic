import { useState, useEffect } from 'react';
import { X, CalendarCheck, CheckCircle2, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { TREATMENTS_LIST } from '../data/treatmentsData';
import './AppointmentModal.css';

export default function AppointmentModal({ isOpen, onClose, preselectedTreatment = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    treatment: preselectedTreatment || '',
    preferredDate: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedTreatment) {
      setFormData((prev) => ({ ...prev, treatment: preselectedTreatment }));
    }
  }, [preselectedTreatment]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your full name.';
    const digits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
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

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    setFormData({
      name: '',
      phone: '',
      email: '',
      treatment: '',
      preferredDate: '',
      notes: '',
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="appointment-modal-title" onClick={handleResetAndClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={handleResetAndClose} aria-label="Close appointment dialog">
          <X size={20} />
        </button>

        {submitted ? (
          <div className="modal-success">
            <div className="modal-success-icon">
              <CheckCircle2 size={42} />
            </div>
            <h3>Appointment Request Received</h3>
            <p>
              Thank you, <strong>{formData.name}</strong>. Our care coordinator at {CLINIC_INFO.name} will call you shortly on{' '}
              <strong>{formData.phone}</strong> to confirm your slot.
            </p>
            <div className="modal-success-hours">
              <Phone size={16} />
              <span>Need urgent care? Call {CLINIC_INFO.phoneDisplay}</span>
            </div>
            <button type="button" className="btn btn-primary" onClick={handleResetAndClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="modal-header">
              <span className="modal-badge">
                <CalendarCheck size={15} />
                <span>{CLINIC_INFO.timings}</span>
              </span>
              <h2 id="appointment-modal-title">Fix an Appointment</h2>
              <p>Schedule a comfortable, personalized visit with our dental specialists in Hosur.</p>
            </div>

            <form className="modal-form" onSubmit={handleSubmit} noValidate>
              <div className="modal-field">
                <label htmlFor="appt-name">
                  Patient Name <span className="req">*</span>
                </label>
                <input
                  id="appt-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                {errors.name && <span className="field-err">{errors.name}</span>}
              </div>

              <div className="modal-row">
                <div className="modal-field">
                  <label htmlFor="appt-phone">
                    Phone Number <span className="req">*</span>
                  </label>
                  <input
                    id="appt-phone"
                    type="tel"
                    placeholder="+91 98XXXXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                  {errors.phone && <span className="field-err">{errors.phone}</span>}
                </div>

                <div className="modal-field">
                  <label htmlFor="appt-email">Email (Optional)</label>
                  <input
                    id="appt-email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  {errors.email && <span className="field-err">{errors.email}</span>}
                </div>
              </div>

              <div className="modal-row">
                <div className="modal-field">
                  <label htmlFor="appt-treatment">Treatment / Consultation</label>
                  <select
                    id="appt-treatment"
                    value={formData.treatment}
                    onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                  >
                    <option value="">General Dental Consultation</option>
                    {TREATMENTS_LIST.map((t) => (
                      <option key={t.id} value={t.title}>
                        {t.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="modal-field">
                  <label htmlFor="appt-date">Preferred Date</label>
                  <input
                    id="appt-date"
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-field">
                <label htmlFor="appt-notes">Notes (Optional)</label>
                <textarea
                  id="appt-notes"
                  rows={2}
                  placeholder="Share any symptoms or preferred time"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Confirm Appointment Request
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
