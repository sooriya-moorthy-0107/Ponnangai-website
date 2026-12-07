import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Star, MapPin, ExternalLink, MessageSquare } from 'lucide-react';
import { googleBranches } from '../data/communityData';
import './Community.css';

const Reviews = () => {
  return (
    <div className="community-page">
      <Helmet>
        <title>Google Reviews &amp; Branch Ratings | Ponnangai Enterprises</title>
        <meta
          name="description"
          content="Explore Google Business locations and customer reviews for Ponnangai Enterprises across Aynavaram, Amjikarai, and Kolathur in Chennai."
        />
        <link rel="canonical" href="https://www.ponnangai.com/reviews" />
        <meta property="og:title" content="Google Reviews & Branch Ratings | Ponnangai Enterprises" />
        <meta
          property="og:description"
          content="View or leave Google Reviews for Ponnangai Enterprises across our 3 Chennai locations."
        />
        <meta property="og:url" content="https://www.ponnangai.com/reviews" />
      </Helmet>

      <section className="community-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="badge-orange mb-2">
              <Star size={14} /> 3 Chennai Locations on Google
            </span>
            <h1 className="section-title">
              Customer <span>Google Reviews</span>
            </h1>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>
              Verified Google Maps profiles for our Aynavaram HQ, Amjikarai Factory Outlet, and Kolathur Shop.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container community-section">
        <div className="reviews-branches-grid">
          {googleBranches.map((branch) => (
            <motion.div
              key={branch.id}
              className="glass-panel review-branch-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <span className="review-google-pill">Google Business Profile</span>
              <div className="review-stars-row" aria-label="Google Reviews">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={16} fill="#F59E0B" color="#F59E0B" />
                ))}
              </div>
              <h2>{branch.name}</h2>
              <p className="review-branch-highlight">{branch.highlight}</p>
              <div className="review-branch-address">
                <MapPin size={16} style={{ color: branch.accent, flexShrink: 0, marginTop: '2px' }} />
                <span>{branch.address}</span>
              </div>
              <div className="review-branch-actions">
                <a
                  href={branch.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <span>View Google Reviews</span>
                  <ExternalLink size={14} />
                </a>
                <a
                  href={`https://wa.me/917550095969?text=${encodeURIComponent(`Hi, I am enquiring about ${branch.shortLabel}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <MessageSquare size={14} />
                  <span>WhatsApp Branch</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="glass-panel reviews-note-box">
          <h3>Want to Feature Specific Customer Quotes Here?</h3>
          <p>
            Google Maps does not expose live individual reviews without a Google Places API key and Place IDs. All 3 official Google Maps profiles above link directly to your live Google Reviews—and if you share your favorite customer review quotes or a Places API key, we can display them directly inside these cards and on the Home page carousel.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
