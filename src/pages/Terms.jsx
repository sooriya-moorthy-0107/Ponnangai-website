import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FileText, ClipboardCheck, PackageCheck, AlertTriangle, Truck, MapPin, Phone, Mail } from 'lucide-react';
import './Legal.css';

const Terms = () => {
  return (
    <div className="legal-page">
      <Helmet>
        <title>Terms of Service &amp; Bulk Order Terms | Ponnangai Enterprises</title>
        <meta
          name="description"
          content="Terms of Service and Bulk Order Terms for Ponnangai Enterprises covering enquiry vs. confirmed orders, bulk pricing validity, and product usage disclaimers."
        />
        <link rel="canonical" href="https://www.ponnangai.com/terms" />
        <meta property="og:title" content="Terms of Service & Bulk Order Terms | Ponnangai Enterprises" />
        <meta
          property="og:description"
          content="Enquiry vs. confirmed order terms, bulk pricing validity, and product safety disclaimers for Ponnangai Enterprises."
        />
        <meta property="og:url" content="https://www.ponnangai.com/terms" />
      </Helmet>

      <section className="legal-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="badge-orange mb-2">
              <FileText size={14} /> Terms &amp; Bulk Order Policy
            </span>
            <h1 className="section-title">
              Terms of Service &amp; <span>Bulk Order Terms</span>
            </h1>
            <p className="section-subtitle" style={{ marginBottom: '0.5rem' }}>
              Clear guidelines for enquiries, institutional quotations, and safe product usage.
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
              <ClipboardCheck size={20} className="legal-section-icon" />
              1. Enquiry vs. Confirmed Order Terms
            </h2>
            <p>
              Submitting an enquiry through our website forms, downloading our product brochure, or initiating a WhatsApp chat constitutes a <strong>request for information or quotation only</strong>—it does not create a binding purchase contract or reserve inventory.
            </p>
            <ul className="legal-list">
              <li>An order is considered <strong>confirmed</strong> only after Ponnangai Enterprises issues an official quotation or proforma invoice and agreed payment/purchase order terms are fulfilled.</li>
              <li>Product availability, pack sizes, and dispatch schedules are confirmed at the time of order acceptance.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>
              <PackageCheck size={20} className="legal-section-icon" />
              2. Bulk Pricing Validity &amp; Custom Formulations
            </h2>
            <p>
              Wholesale, institutional, and 5L bulk formulation prices vary based on order volume, packaging requirements, delivery location, and raw material market rates.
            </p>
            <ul className="legal-list">
              <li>All bulk quotations are valid only for the validity window specified in the written quote (or 15 days from issue if unspecified).</li>
              <li>Prices are subject to revision if order quantities, delivery schedules, or formulation specifications change after quotation.</li>
              <li>Custom-labelled or tailored institutional formulations may require minimum order quantities (MOQ) and advance confirmation.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>
              <Truck size={20} className="legal-section-icon" />
              3. Delivery, Inspection &amp; Claims
            </h2>
            <p>
              Delivery timelines and freight/transport arrangements are agreed upon per order. Customers are requested to inspect shipments upon receipt and notify us within 48 hours of delivery regarding any transit leakage, damage, or quantity discrepancy so we can assist promptly.
            </p>
          </div>

          <div className="legal-section">
            <h2>
              <AlertTriangle size={20} className="legal-section-icon" />
              4. Product Usage &amp; Safety Disclaimers
            </h2>
            <p>
              Ponnangai Enterprises manufactures industrial-grade and household cleaning liquids, surface sanitizers, fabric softeners, and housekeeping solutions. Safe and effective results depend on proper handling:
            </p>
            <ul className="legal-list">
              <li>Always follow the dilution ratios, surface compatibility notes, and safety instructions printed on each product label.</li>
              <li>Keep all cleaning chemicals out of reach of children and pets, and avoid direct contact with eyes or prolonged skin exposure.</li>
              <li>Do not mix different chemical cleaners unless explicitly instructed, and store containers upright in a cool, dry place away from direct sunlight.</li>
              <li>Ponnangai Enterprises is not responsible for surface damage, discoloration, or injury resulting from improper dilution, misuse, or application on incompatible materials.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>5. Privacy &amp; Contact Details</h2>
            <p>
              Your use of our enquiry forms is also governed by our{' '}
              <Link to="/privacy-policy" className="legal-inline-link">
                Privacy Policy
              </Link>
              . For order enquiries, bulk quotes, or support, contact us at:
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

export default Terms;
