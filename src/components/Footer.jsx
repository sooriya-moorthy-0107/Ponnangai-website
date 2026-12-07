import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, X, ArrowUpRight } from 'lucide-react';
import Modal from './ui/Modal';
import { useLoader } from '../context/LoaderContext';
import { useEnquiry } from '../context/EnquiryContext';
import './Footer.css';

const Footer = () => {
  const [popupInfo, setPopupInfo] = useState(null);
  const navigate = useNavigate();
  const { triggerLoader } = useLoader();
  const { openEnquiry } = useEnquiry();

  const handleIconClick = (e, type) => {
    e.preventDefault();
    if (type === 'mail') {
      setPopupInfo({ title: 'Email Us Directly', content: 'info@ponnangai.com' });
    } else if (type === 'phone') {
      setPopupInfo({ title: 'Call Customer Support', content: '+91 755 009 5969 / +91 9360249450' });
    } else if (type === 'map') {
      setPopupInfo({ title: 'Manufacturing Location', content: '2, Muththamman Street, Muthuamman Nagar, Ayanavaram, Chennai - 600023, Tamil Nadu' });
    }
  };

  const handleContactUs = () => {
    setPopupInfo(null);
    openEnquiry();
  };

  return (
    <footer className="footer">
      {/* Quick Modal Popup */}
      {popupInfo && (
        <Modal 
          isOpen={!!popupInfo} 
          onClose={() => setPopupInfo(null)}
          title={popupInfo.title}
        >
          <div className="footer-popup-content">
            <p>{popupInfo.content}</p>
            <button className="btn btn-primary w-full" onClick={handleContactUs}>
              Contact Us Now
            </button>
          </div>
        </Modal>
      )}

      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo" onClick={() => triggerLoader()} style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <img src="/assets/logo.png" alt="Ponnangai Logo" loading="lazy" decoding="async" />
            <span style={{ color: '#FFFFFF', fontWeight: '700', fontSize: '1.2rem' }}>Ponnangai Enterprises</span>
          </Link>
          <p className="brand-tagline">
            <strong style={{ color: 'var(--orange-400)', display: 'block', marginBottom: '6px', fontSize: '1.08rem', letterSpacing: '0.02em' }}>&ldquo;Brilliant Cleanliness&rdquo;</strong>
            High-performance, industrial-grade cleaning solutions engineered for absolute hygiene, radiant shine, and lasting freshness.
          </p>
          <div className="footer-socials">
            <motion.a 
              href="mailto:info@ponnangai.com" 
              className="social-icon" 
              onClick={(e) => handleIconClick(e, 'mail')}
              whileHover={{ scale: 1.15, backgroundColor: "var(--primary-orange)" }}
              whileTap={{ scale: 0.9 }}
              title="Email Us"
              aria-label="Email Us"
            >
              <Mail size={18} aria-hidden="true" />
            </motion.a>
            <motion.a 
              href="tel:+917550095969" 
              className="social-icon" 
              onClick={(e) => handleIconClick(e, 'phone')}
              whileHover={{ scale: 1.15, backgroundColor: "var(--primary-orange)" }}
              whileTap={{ scale: 0.9 }}
              title="Call Us"
              aria-label="Call Us"
            >
              <Phone size={18} aria-hidden="true" />
            </motion.a>
            <motion.a 
              href="#headquarters" 
              className="social-icon" 
              onClick={(e) => handleIconClick(e, 'map')}
              whileHover={{ scale: 1.15, backgroundColor: "var(--primary-orange)" }}
              whileTap={{ scale: 0.9 }}
              title="Location"
              aria-label="Manufacturing Location"
            >
              <MapPin size={18} aria-hidden="true" />
            </motion.a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/" onClick={() => triggerLoader()}>Home Page</Link></li>
            <li><Link to="/about">About Our Heritage</Link></li>
            <li><Link to="/products">Product Catalog</Link></li>
            <li><Link to="/blog">Blog &amp; Guides</Link></li>
            <li><Link to="/reviews">Google Reviews</Link></li>
            <li><Link to="/contact">Get In Touch</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms &amp; Bulk Order Policy</Link></li>
          </ul>
        </div>

        <div className="footer-contact-col" id="headquarters">
          <h4>Headquarters</h4>
          <ul className="footer-contact-list">
            <li>
              <button
                type="button"
                className="footer-contact-btn"
                onClick={(e) => handleIconClick(e, 'map')}
              >
                <MapPin size={20} className="icon-orange" aria-hidden="true" />
                <span>
                  2/1 Muthuamman Kovil St, Aynavaram,<br />
                  Chennai - 600023, Tamil Nadu
                </span>
              </button>
            </li>
            <li>
              <Phone size={20} className="icon-orange" aria-hidden="true" />
              <span className="footer-contact-links-group">
                <a href="tel:+917550095969" className="footer-contact-link">+91 755 009 5969</a>
                {' / '}
                <a href="tel:+919360249450" className="footer-contact-link">9360249450</a>
              </span>
            </li>
            <li>
              <a href="mailto:info@ponnangai.com" className="footer-contact-link">
                <Mail size={20} className="icon-orange" aria-hidden="true" />
                <span>info@ponnangai.com</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-flex">
          <p className="font-mono" style={{ fontSize: '0.8rem' }}>© 2026 Ponnangai Enterprises. All rights reserved.</p>
          <span className="footer-badge">Brilliant Cleanliness &mdash; Engineered</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
