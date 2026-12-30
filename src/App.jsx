import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import AppointmentModal from './components/AppointmentModal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TreatmentsPage from './pages/TreatmentsPage';
import FaqPage from './pages/FaqPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';

export default function App() {
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState('');

  const handleOpenAppointment = (treatmentTitle = '') => {
    setSelectedTreatment(typeof treatmentTitle === 'string' ? treatmentTitle : '');
    setAppointmentOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-shell">
        <Navbar onOpenAppointment={() => handleOpenAppointment('')} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage onOpenAppointment={handleOpenAppointment} />} />
            <Route path="/about" element={<AboutPage onOpenAppointment={handleOpenAppointment} />} />
            <Route path="/treatments" element={<TreatmentsPage onOpenAppointment={handleOpenAppointment} />} />
            <Route path="/faq" element={<FaqPage onOpenAppointment={handleOpenAppointment} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="*" element={<HomePage onOpenAppointment={handleOpenAppointment} />} />
          </Routes>
        </main>
        <Footer />
        <AppointmentModal
          isOpen={appointmentOpen}
          onClose={() => setAppointmentOpen(false)}
          preselectedTreatment={selectedTreatment}
        />
      </div>
    </BrowserRouter>
  );
}
