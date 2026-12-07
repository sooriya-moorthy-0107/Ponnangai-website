import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Home, Package, Phone, ArrowLeft, RotateCcw, Sparkles } from 'lucide-react';
import './NotFound.css';

const foamClusters = [
  { left: '4%', size: 78, delay: 0.1 },
  { left: '12%', size: 96, delay: 0.25 },
  { left: '22%', size: 68, delay: 0.05 },
  { left: '31%', size: 105, delay: 0.3 },
  { left: '42%', size: 84, delay: 0.15 },
  { left: '53%', size: 98, delay: 0.2 },
  { left: '64%', size: 72, delay: 0.1 },
  { left: '74%', size: 102, delay: 0.28 },
  { left: '84%', size: 80, delay: 0.12 },
  { left: '93%', size: 90, delay: 0.22 },
];

const risingBubbles = [
  { left: '8%', size: 16, duration: 5.5, delay: 0.6 },
  { left: '16%', size: 28, duration: 6.8, delay: 1.1 },
  { left: '25%', size: 12, duration: 4.9, delay: 0.9 },
  { left: '34%', size: 22, duration: 6.2, delay: 1.5 },
  { left: '44%', size: 18, duration: 5.8, delay: 0.8 },
  { left: '54%', size: 32, duration: 7.4, delay: 1.3 },
  { left: '63%', size: 14, duration: 5.1, delay: 1.8 },
  { left: '72%', size: 26, duration: 6.5, delay: 0.7 },
  { left: '81%', size: 20, duration: 5.9, delay: 1.4 },
  { left: '90%', size: 30, duration: 7.0, delay: 1.0 },
  { left: '19%', size: 10, duration: 4.5, delay: 2.1 },
  { left: '68%', size: 15, duration: 5.3, delay: 2.3 },
];

const NotFound = () => {
  const [animKey, setAnimKey] = useState(0);

  return (
    <div className="not-found-page">
      <Helmet>
        <title>404 Page Not Found | Ponnangai Enterprises</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      {/* Full-page animated Cloth Wash pour & foam stage */}
      <div className="clothwash-stage" key={animKey} aria-hidden="true">
        {/* Tilting Cloth Wash Bottle */}
        <motion.div
          className="pour-bottle-wrap"
          initial={{ x: 60, y: -40, rotate: 0, opacity: 0 }}
          animate={{
            x: 0,
            y: 0,
            rotate: [0, -118, -118, -12],
            opacity: [0, 1, 1, 0.92],
          }}
          transition={{
            duration: 3.4,
            times: [0, 0.22, 0.78, 1],
            ease: 'easeInOut',
          }}
        >
          <img
            src="/assets/products/S_Clothwash.webp"
            alt=""
            className="pour-bottle-img"
          />
        </motion.div>

        {/* Liquid Pour Stream */}
        <motion.div
          className="pour-stream"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{
            scaleY: [0, 1, 1, 0],
            opacity: [0, 0.95, 0.95, 0],
          }}
          transition={{
            duration: 2.4,
            delay: 0.55,
            times: [0, 0.18, 0.82, 1],
            ease: 'easeInOut',
          }}
        />

        {/* Full-page Rising Cloth Wash Liquid & Foam */}
        <motion.div
          className="foam-flood"
          initial={{ height: '0%' }}
          animate={{ height: '100%' }}
          transition={{
            duration: 2.6,
            delay: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* Creamy Foam Crest */}
          <div className="foam-crest">
            {foamClusters.map((puff, idx) => (
              <span
                key={idx}
                className="foam-puff"
                style={{
                  left: puff.left,
                  width: `${puff.size}px`,
                  height: `${puff.size}px`,
                  animationDelay: `${puff.delay}s`,
                }}
              />
            ))}
          </div>

          {/* Floating Suds & Soap Bubbles */}
          <div className="foam-bubbles-layer">
            {risingBubbles.map((b, idx) => (
              <span
                key={idx}
                className="soap-bubble"
                style={{
                  left: b.left,
                  width: `${b.size}px`,
                  height: `${b.size}px`,
                  animationDuration: `${b.duration}s`,
                  animationDelay: `${b.delay}s`,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Centered Frosted Glass 404 Card */}
      <div className="container not-found-container">
        <motion.div
          className="not-found-card"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="not-found-badge font-mono">
            <Sparkles size={14} />
            <span>Oops! Cloth Wash Spill</span>
          </span>

          <div className="not-found-code font-mono">404</div>
          <h1>404 Error — Page Not Found</h1>
          <p className="not-found-desc">
            Looks like our Cloth Wash foamed up the whole page! Even our toughest stain remover
            couldn&apos;t find the URL you&apos;re looking for.
          </p>

          <div className="not-found-actions">
            <Link to="/" className="btn-primary">
              <Home size={18} />
              <span>Back to Home</span>
            </Link>
            <Link to="/products" className="btn-secondary">
              <Package size={18} />
              <span>Browse Products</span>
            </Link>
            <Link to="/contact" className="btn-outline">
              <Phone size={18} />
              <span>Contact Us</span>
            </Link>
          </div>

          <div className="not-found-footer-links">
            <button
              type="button"
              className="not-found-back-link"
              onClick={() => window.history.back()}
            >
              <ArrowLeft size={16} />
              <span>Go back</span>
            </button>

            <button
              type="button"
              className="not-found-replay-link"
              onClick={() => setAnimKey((k) => k + 1)}
            >
              <RotateCcw size={15} />
              <span>Pour Again</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
