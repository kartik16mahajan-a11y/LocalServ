import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import useLocalStorage from '../../hooks/useLocalStorage';
import { isEmail } from '../../utils/validators';
import Modal from '../../components/Modal';
import './Footer.css';

const POLICY_DETAILS = {
  'Privacy Policy':
    'LocalServ collects only the contact details and service address required to confirm your doorstep booking. Session data for this frontend demo is stored locally in your browser.',
  'Terms of Service':
    'All listed services include upfront starting rates and verified specialist dispatch. Bookings can be rescheduled or cancelled prior to specialist arrival from My Bookings.',
  'Security & Background Check':
    'Every LocalServ professional completes identity verification, address screening, and trade skill evaluation, backed by a 30-day rework guarantee.',
};

function Footer() {
  const { currentUser, openAuth } = useAuth();
  const { showToast } = useToast();

  const [cityInput, setCityInput] = useState('');
  const [cityResult, setCityResult] = useState(null);
  const [emailInput, setEmailInput] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState(null);
  const [subscribedEmails, setSubscribedEmails] = useLocalStorage('ls_newsletter', []);
  const [activePolicy, setActivePolicy] = useState(null);

  const { services, cities } = useData();
  const popularServices = useMemo(() => services.slice(0, 7), [services]);

  // Check if the typed city or locality is one of our active cities
  const handleCityCheck = (e) => {
    e.preventDefault();
    const text = cityInput.trim().toLowerCase();
    if (!text) {
      const msg = 'Please enter your city name.';
      setCityResult({ type: 'error', text: msg });
      showToast(msg, 'error');
      return;
    }
    if (text.length < 2) {
      const msg = 'Please enter at least 2 characters.';
      setCityResult({ type: 'error', text: msg });
      showToast(msg, 'error');
      return;
    }

    const found = cities.find(
      (c) =>
        c.name.toLowerCase().includes(text) ||
        c.area.toLowerCase().includes(text) ||
        text.includes(c.name.toLowerCase().split(' ')[0])
    );

    if (found) {
      const msg = `Good news! LocalServ is available in ${found.name} (${found.area}).`;
      setCityResult({ type: 'available', text: msg });
      showToast(msg);
    } else {
      const msg = 'Sorry, we are not in that city yet. Coming soon!';
      setCityResult({ type: 'unavailable', text: msg });
      showToast(msg, 'info');
    }
    setCityInput('');
  };

  const handleCityChipClick = (city) => {
    const msg = `Active in ${city.name} — covering ${city.area}.`;
    setCityResult({ type: 'available', text: msg });
    showToast(msg, 'info');
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    const email = emailInput.trim().toLowerCase();
    if (!isEmail(email)) {
      const msg = 'Please enter a valid email address.';
      setNewsletterStatus({ type: 'error', text: msg });
      showToast(msg, 'error');
      return;
    }

    if (subscribedEmails.includes(email)) {
      const msg = 'This email is already subscribed to LocalServ updates.';
      setNewsletterStatus({ type: 'info', text: msg });
      showToast(msg, 'info');
      return;
    }

    setSubscribedEmails((prev) => [...prev, email]);
    const msg = 'Subscribed! You will receive our latest offers.';
    setNewsletterStatus({ type: 'success', text: msg });
    showToast(msg);
    setEmailInput('');
  };

  return (
    <footer className="footer-root">
      <div className="container">
        {/* Provider call-to-action: hidden for logged-in providers */}
        {currentUser?.role !== 'provider' && (
          <div className="footer-partner-banner">
            <div className="partner-banner-text">
              <span className="partner-badge">Service Provider Network</span>
              <h3>Are you a certified electrician, chef, plumber, or technician?</h3>
              <p>Join 1,200+ top service professionals earning consistent income with guaranteed weekly payouts.</p>
            </div>
            <button type="button" className="partner-cta-btn" onClick={() => openAuth('signup', 'provider')}>
              Join as a Provider →
            </button>
          </div>
        )}

        <div className="footer-main-grid">
          <div className="footer-col brand-col">
            <Link to="/" className="footer-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <span className="brand-icon">LS</span>
              <span className="brand-title">Local<span className="brand-grad">Serv</span></span>
            </Link>
            <p className="footer-bio">
              India's on-demand marketplace for trusted local trade and household services. Quality-checked, transparent pricing, and instant doorstep booking.
            </p>
            <div className="footer-trust-tags">
              <span className="trust-pill">🛡️ 100% Verified</span>
              <span className="trust-pill">⚡ 30-Min Fast Dispatch</span>
              <span className="trust-pill">💳 Secure UPI / Card</span>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Popular Services</h4>
            <ul className="footer-links-list">
              {popularServices.map((srv) => (
                <li key={srv.id}>
                  <Link to={`/services?search=${encodeURIComponent(srv.title)}`}>{srv.icon} {srv.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Explore Pages</h4>
            <ul className="footer-links-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">All Service Categories</Link></li>
              <li><Link to="/plans">Membership Plans & Combos</Link></li>
              <li><Link to="/reviews">Customer Reviews</Link></li>
              {currentUser?.role === 'user' && <li><Link to="/bookings">My Bookings</Link></li>}
              {currentUser && <li><Link to={currentUser.role === 'provider' ? '/provider' : '/profile'}>My Account</Link></li>}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Available Cities</h4>
            <div className="footer-cities-chips">
              {cities.map((city) => (
                <button
                  key={city.id}
                  type="button"
                  className="footer-city-tag"
                  onClick={() => handleCityChipClick(city)}
                >
                  📍 {city.name}
                </button>
              ))}
            </div>

            <h4 className="footer-col-title footer-col-title-spaced">Check Availability In Your City</h4>
            <form className="footer-subscribe-form" onSubmit={handleCityCheck} noValidate>
              <input
                type="text"
                placeholder="Enter your city"
                aria-label="Enter your city"
                value={cityInput}
                onChange={(e) => {
                  setCityInput(e.target.value);
                  if (cityResult) setCityResult(null);
                }}
              />
              <button type="submit">Check</button>
            </form>
            {cityResult && (
              <p className={`city-check-result ${cityResult.type}`} role="status">
                {cityResult.text}
              </p>
            )}

            <h4 className="footer-col-title footer-col-title-spaced">Service Discounts & Updates</h4>
            <form className="footer-subscribe-form" onSubmit={handleSubscribe} noValidate>
              <input
                type="email"
                placeholder="Enter your email"
                aria-label="Enter your email for updates"
                value={emailInput}
                onChange={(e) => {
                  setEmailInput(e.target.value);
                  if (newsletterStatus) setNewsletterStatus(null);
                }}
              />
              <button type="submit">Join</button>
            </form>
            {newsletterStatus && (
              <p className={`newsletter-feedback ${newsletterStatus.type}`} role="status">
                {newsletterStatus.text}
              </p>
            )}
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p className="copyright-text">
            © {new Date().getFullYear()} LocalServ Technologies Pvt Ltd. All rights reserved. • Frontend Engineering Project (FEE)
          </p>
          <div className="legal-links">
            <button type="button" className="legal-link-btn" onClick={() => setActivePolicy('Privacy Policy')}>
              Privacy Policy
            </button>
            <span className="dot">•</span>
            <button type="button" className="legal-link-btn" onClick={() => setActivePolicy('Terms of Service')}>
              Terms of Service
            </button>
            <span className="dot">•</span>
            <button type="button" className="legal-link-btn" onClick={() => setActivePolicy('Security & Background Check')}>
              Security & Background Check
            </button>
          </div>
        </div>
      </div>

      {activePolicy && (
        <Modal title={activePolicy} onClose={() => setActivePolicy(null)}>
          <p className="modal-text">{POLICY_DETAILS[activePolicy]}</p>
          <div className="modal-actions">
            <button type="button" className="btn btn-primary" onClick={() => setActivePolicy(null)}>
              Got it
            </button>
          </div>
        </Modal>
      )}
    </footer>
  );
}

export default Footer;
