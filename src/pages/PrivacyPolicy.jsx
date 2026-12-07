import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ShieldCheck, Database, MessageSquare, Cookie, Trash2, MapPin, Phone, Mail } from 'lucide-react';
import './Legal.css';

const PrivacyPolicy = () => {
  return (
    <div className="legal-page">
      <Helmet>
        <title>Privacy Policy | Ponnangai Enterprises</title>
        <meta
          name="description"
          content="Privacy Policy for Ponnangai Enterprises. Learn how we handle enquiry details shared via our contact forms and WhatsApp."
        />
        <link rel="canonical" href="https://www.ponnangai.com/privacy-policy" />
        <meta property="og:title" content="Privacy Policy | Ponnangai Enterprises" />
        <meta
          property="og:description"
          content="Learn how Ponnangai Enterprises handles your enquiry information and how to request data deletion."
        />
        <meta property="og:url" content="https://www.ponnangai.com/privacy-policy" />
      </Helmet>

      <section className="legal-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="badge-orange mb-2">
              <ShieldCheck size={14} /> Privacy &amp; Data Protection
            </span>
            <h1 className="section-title">
              Privacy <span>Policy</span>
            </h1>
            <p className="section-subtitle" style={{ marginBottom: '0.5rem' }}>
              Transparency on how Ponnangai Enterprises handles your enquiry details.
            </p>
            <p className="legal-updated">Last updated: December 2026</p>
          </motion.div>
        </div>
      </section>

      <section className="container legal-content-section">
        <motion.div
          className="glass-panel legal-card"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="legal-section">
            <h2>
              <Database size={20} className="legal-section-icon" />
              1. Information We Collect
            </h2>
            <p>
              When you fill out an enquiry form on our website (such as our Contact page or Quick Enquiry modal), we collect the following details that you voluntarily provide to initiate communication:
            </p>
            <ul className="legal-list">
              <li><strong>Full Name</strong> — so we know how to address you.</li>
              <li><strong>Phone / WhatsApp Number</strong> — to respond to your enquiry directly.</li>
              <li><strong>Email Address</strong> (optional) — if you prefer quotations or follow-ups by email.</li>
              <li><strong>Enquiry Message</strong> — product requirements, bulk quantities, or questions.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>
              <MessageSquare size={20} className="legal-section-icon" />
              2. How Your Form Submission Works (No Website Database)
            </h2>
            <p>
              Our website does <strong>not</strong> store your form submissions in a backend database or third-party CRM. Instead, clicking &ldquo;Send Inquiry via WhatsApp&rdquo; formats your entered details into a pre-filled message and opens WhatsApp directly so you can send the enquiry to our team.
            </p>
            <p>
              Once you send a message on WhatsApp, or contact us via phone or email, your communication is handled directly through those channels and subject to their respective platform privacy practices.
            </p>
          </div>

          <div className="legal-section">
            <h2>
              <ShieldCheck size={20} className="legal-section-icon" />
              3. How We Use Your Information
            </h2>
            <p>We use the contact details and enquiry information you share strictly for:</p>
            <ul className="legal-list">
              <li>Responding to your product enquiries via WhatsApp, phone, or email.</li>
              <li>Sharing bulk pricing quotations, product specifications, and brochure details.</li>
              <li>Coordinating confirmed orders, billing, and delivery logistics.</li>
            </ul>
            <p>
              We do <strong>not</strong> sell, rent, or trade your personal information to third parties for marketing or any other purpose.
            </p>
          </div>

          <div className="legal-section">
            <h2>
              <Cookie size={20} className="legal-section-icon" />
              4. Cookies &amp; Analytics
            </h2>
            <p>
              Our website currently does <strong>not</strong> use advertising trackers or analytics cookies (such as Google Analytics or Meta Pixel). Only essential browser functionality needed to render the site is used. If we introduce analytics or tracking cookies in the future, this policy will be updated and appropriate cookie consent controls will be provided.
            </p>
          </div>

          <div className="legal-section">
            <h2>
              <Trash2 size={20} className="legal-section-icon" />
              5. Data Retention &amp; Deletion Requests
            </h2>
            <p>
              We retain WhatsApp, phone, and email correspondence only for as long as necessary to answer your enquiry, fulfill orders, or comply with applicable business/tax record requirements.
            </p>
            <p>
              You may request deletion of your enquiry history or contact details from our WhatsApp/email records at any time by emailing us at{' '}
              <a href="mailto:info@ponnangai.com" className="legal-inline-link">
                info@ponnangai.com
              </a>{' '}
              or calling <strong>+91 755 009 5969 / +91 9360249450</strong>. We will process your request promptly.
            </p>
          </div>

          <div className="legal-section">
            <h2>6. Business Contact Details</h2>
            <p>
              If you have any questions about this Privacy Policy or wish to review or delete your information, please reach out to us using the details below (also see our{' '}
              <Link to="/terms" className="legal-inline-link">
                Terms of Service &amp; Bulk Order Terms
              </Link>
              ):
            </p>
            <div className="legal-contact-box">
              <div className="legal-contact-item">
                <MapPin size={20} />
                <div>
                  <h4>Ponnangai Enterprises</h4>
                  <p>2/1 Muthuamman Kovil St, Ayanavaram, Chennai - 600023, Tamil Nadu</p>
                </div>
              </div>
              <div className="legal-contact-item">
                <Phone size={20} />
                <div>
                  <h4>Phone / WhatsApp</h4>
                  <p>+91 755 009 5969<br />+91 9360249450</p>
                </div>
              </div>
              <div className="legal-contact-item">
                <Mail size={20} />
                <div>
                  <h4>Email</h4>
                  <p>info@ponnangai.com</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
