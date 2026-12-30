import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const PAGE_TITLES = {
  '/': 'Sakthi Dental Clinic, Hosur | Specialized Dental Care for Women, Children & Families',
  '/about': 'About Us | Sakthi Dental Clinic, Hosur — Dr. Anupriya & Team',
  '/treatments': 'Treatments & Services | Sakthi Dental Clinic, Hosur',
  '/faq': 'Frequently Asked Questions | Sakthi Dental Clinic, Hosur',
  '/contact': 'Contact Us | Sakthi Dental Clinic, Hosur',
  '/privacy-policy': 'Privacy Policy | Sakthi Dental Clinic, Hosur',
};

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = PAGE_TITLES[pathname] || PAGE_TITLES['/'];
  }, [pathname]);

  return null;
}
