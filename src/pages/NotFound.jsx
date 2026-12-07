import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Home, Package, Phone, ArrowLeft, RotateCcw, Sparkles } from 'lucide-react';
import { useLoader } from '../context/LoaderContext';
import './NotFound.css';

const foamClusters = [
  { left: '2%', size: 88, delay: 0.1 },
  { left: '10%', size: 110, delay: 0.25 },
  { left: '19%', size: 78, delay: 0.05 },
  { left: '28%', size: 118, delay: 0.3 },
  { left: '38%', size: 92, delay: 0.15 },
  { left: '48%', size: 114, delay: 0.2 },
  { left: '58%', size: 84, delay: 0.1 },
  { left: '68%', size: 116, delay: 0.28 },
  { left: '78%', size: 90, delay: 0.12 },
  { left: '87%', size: 108, delay: 0.22 },
  { left: '95%', size: 86, delay: 0.18 },
];

const risingBubbles = [
  { left: '7%', size: 18, duration: 5.2, delay: 1.2 },
  { left: '15%', size: 30, duration: 6.4, delay: 1.5 },
  { left: '23%', size: 14, duration: 4.8, delay: 1.4 },
  { left: '32%', size: 24, duration: 5.9, delay: 1.8 },
  { left: '41%', size: 20, duration: 5.5, delay: 1.3 },
  { left: '51%', size: 34, duration: 7.0, delay: 1.6 },
  { left: '60%', size: 16, duration: 5.0, delay: 2.0 },
  { left: '69%', size: 28, duration: 6.2, delay: 1.3 },
  { left: '78%', size: 22, duration: 5.7, delay: 1.9 },
  { left: '88%', size: 32, duration: 6.8, delay: 1.4 },
  { left: '18%', size: 12, duration: 4.4, delay: 2.3 },
  { left: '64%', size: 16, duration: 5.1, delay: 2.4 },
  { left: '46%', size: 26, duration: 6.1, delay: 2.1 },
  { left: '93%', size: 18, duration: 5.4, delay: 1.7 },
];

const NotFound = () => {
  const { showLoader } = useLoader();
  const [animKey, setAnimKey] = useState(0);

  // Wait until the global CinematicLoader finishes so the user sees the full pour & foam sequence
  const isReady = !showLoader;

  return (
    <div className="not-found-page">
      <Helmet>
        <title>404 Page Not Found | Ponnangai Enterprises</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      {isReady && (
        <>
          {/* Full-page animated Cloth Wash pour & foam stage */}
          <div className="clothwash-stage" key={`stage-${animKey}`} aria-hidden="true">
            {/* Step 1: Cloth Wash Bottle Enters & Tilts to Pour */}
            <motion.div
              className="pour-bottle-wrap"
              initial={{ x: 100, y: -60, rotate: 0, opacity: 0 }}
              animate={{
                x: [100, 0, 0, 0, 40],
                y: [-60, 0, 6, 0, -30],
                rotate: [0, -122, -124, -118, -10],
                opacity: [0, 1, 1, 1, 0],
              }}
              transition={{
                duration: 3.3,
                times: [0, 0.2, 0.5, 0.82, 1],
                ease: 'easeInOut',
              }}
            >
              <img
                src="/assets/products/S_Clothwash.webp"
                alt=""
                className="pour-bottle-img"
              />
            </motion.div>

            {/* Step 2: Flowing Liquid Pour Stream */}
            <motion.div
              className="pour-stream"
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{
                scaleY: [0, 1, 1, 0],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 2.35,
                delay: 0.55,
                times: [0, 0.16, 0.84, 1],
                ease: 'easeInOut',
              }}
            />

            {/* Step 3: Full-Page Rising Cloth Wash Liquid & Foam */}
            <motion.div
              className="foam-flood"
              initial={{ height: '0%' }}
              animate={{ height: '100%' }}
              transition={{
                duration: 2.35,
                delay: 0.75,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Animated SVG Wave Surface */}
              <div className="liquid-wave-wrap">
                <svg
                  className="liquid-wave"
                  viewBox="0 0 1440 120"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,48 C240,110 480,-10 720,48 C960,106 1200,-8 1440,48 L1440,120 L0,120 Z"
                    fill="rgba(224, 238, 255, 0.95)"
                  />
                </svg>
              </div>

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

              {/* Continuous Floating Suds & Soap Bubbles */}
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

          {/* Step 4: 404 Error Box Smoothly Appears After Foam Fills the Screen */}
          <div className="container not-found-container" key={`card-${animKey}`}>
            <motion.div
              className="not-found-card"
              initial={{ opacity: 0, y: 48, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: 2.65,
                ease: [0.16, 1, 0.3, 1],
              }}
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
        </>
      )}
    </div>
  );
};

export default NotFound;
