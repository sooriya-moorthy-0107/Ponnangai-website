import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Home, Package, Phone, ArrowLeft, RotateCcw, Sparkles } from 'lucide-react';
import { useLoader } from '../context/LoaderContext';
import './NotFound.css';

const pourBottles = [
  {
    id: 'clothwash',
    src: '/assets/products/S_Clothwash.webp',
    left: '8%',
    tilt: 118,
    delay: 0.05,
    dropColor: '#389FFF',
    mobileHide: false,
  },
  {
    id: 'dishwash',
    src: '/assets/products/S_Dishwash.webp',
    left: '27%',
    tilt: 115,
    delay: 0.18,
    dropColor: '#FACC15',
    mobileHide: true,
  },
  {
    id: 'floorwash',
    src: '/assets/products/S_Floorwash_pink.webp',
    left: '46%',
    tilt: -116,
    delay: 0.1,
    dropColor: '#F472B6',
    mobileHide: false,
  },
  {
    id: 'comfort',
    src: '/assets/products/S_Comfort_blue.webp',
    left: '65%',
    tilt: -118,
    delay: 0.22,
    dropColor: '#60A5FA',
    mobileHide: true,
  },
  {
    id: 'handwash',
    src: '/assets/products/S_Handwash_green.webp',
    left: '82%',
    tilt: -115,
    delay: 0.14,
    dropColor: '#34D399',
    mobileHide: false,
  },
];

const dropletOffsets = [0, 0.22, 0.44, 0.66, 0.88, 1.1];

const foamClusters = [
  { left: '1%', size: 96, delay: 0.08 },
  { left: '10%', size: 118, delay: 0.22 },
  { left: '20%', size: 88, delay: 0.04 },
  { left: '29%', size: 124, delay: 0.28 },
  { left: '39%', size: 96, delay: 0.14 },
  { left: '49%', size: 122, delay: 0.19 },
  { left: '59%', size: 90, delay: 0.09 },
  { left: '69%', size: 120, delay: 0.26 },
  { left: '79%', size: 94, delay: 0.12 },
  { left: '88%', size: 116, delay: 0.21 },
  { left: '95%', size: 92, delay: 0.16 },
];

const risingBubbles = [
  { left: '6%', size: 18, duration: 5.2, delay: 1.1 },
  { left: '14%', size: 30, duration: 6.4, delay: 1.4 },
  { left: '22%', size: 14, duration: 4.8, delay: 1.3 },
  { left: '31%', size: 24, duration: 5.9, delay: 1.7 },
  { left: '40%', size: 20, duration: 5.5, delay: 1.2 },
  { left: '50%', size: 34, duration: 7.0, delay: 1.5 },
  { left: '59%', size: 16, duration: 5.0, delay: 1.9 },
  { left: '68%', size: 28, duration: 6.2, delay: 1.2 },
  { left: '77%', size: 22, duration: 5.7, delay: 1.8 },
  { left: '87%', size: 32, duration: 6.8, delay: 1.3 },
  { left: '18%', size: 12, duration: 4.4, delay: 2.2 },
  { left: '63%', size: 16, duration: 5.1, delay: 2.3 },
  { left: '45%', size: 26, duration: 6.1, delay: 2.0 },
  { left: '93%', size: 18, duration: 5.4, delay: 1.6 },
];

const NotFound = () => {
  const { showLoader } = useLoader();
  const [animKey, setAnimKey] = useState(0);

  // Wait until global CinematicLoader finishes so visitors see the full animation
  const isReady = !showLoader;

  return (
    <div className="not-found-page">
      <Helmet>
        <title>404 Page Not Found | Ponnangai Enterprises</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      {isReady && (
        <>
          <div className="clothwash-stage" key={`stage-${animKey}`} aria-hidden="true">
            {/* Step 1: Multiple Bottles Glide In, Tilt & Pour Organic Droplets */}
            {pourBottles.map((bottle) => (
              <div
                key={bottle.id}
                className={`pour-station ${bottle.mobileHide ? 'hide-mobile' : ''}`}
                style={{ left: bottle.left }}
              >
                <motion.div
                  className="pour-bottle-wrap"
                  initial={{ y: -120, rotate: 0, opacity: 0 }}
                  animate={{
                    y: [-120, 0, 8, 0, -110],
                    rotate: [0, bottle.tilt, bottle.tilt + 4, bottle.tilt, 0],
                    opacity: [0, 1, 1, 1, 0],
                  }}
                  transition={{
                    duration: 2.8,
                    delay: bottle.delay,
                    times: [0, 0.22, 0.5, 0.78, 1],
                    ease: 'easeInOut',
                  }}
                >
                  <img src={bottle.src} alt="" className="pour-bottle-img" />
                </motion.div>

                {/* Falling Liquid Droplets from Each Bottle */}
                <div className="droplet-lane">
                  {dropletOffsets.map((offset, idx) => (
                    <motion.span
                      key={idx}
                      className="pour-droplet"
                      style={{
                        background: `radial-gradient(circle at 35% 30%, #ffffff 0%, ${bottle.dropColor} 70%)`,
                        boxShadow: `0 0 12px ${bottle.dropColor}`,
                        left: `${(idx % 2 === 0 ? -1 : 1) * (idx * 3)}px`,
                      }}
                      initial={{ y: 0, scale: 0.4, opacity: 0 }}
                      animate={{
                        y: [0, 320, 560],
                        scale: [0.5, 1, 0.7],
                        opacity: [0, 0.95, 0],
                      }}
                      transition={{
                        duration: 0.95,
                        delay: bottle.delay + 0.42 + offset,
                        ease: 'easeIn',
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}

            {/* Step 2: Full-Page Smooth Rising Foam & Liquid */}
            <motion.div
              className="foam-flood"
              initial={{ height: '0%' }}
              animate={{ height: '100%' }}
              transition={{
                duration: 2.1,
                delay: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="liquid-wave-wrap">
                <svg className="liquid-wave" viewBox="0 0 1440 120" preserveAspectRatio="none">
                  <path
                    d="M0,48 C240,110 480,-10 720,48 C960,106 1200,-8 1440,48 L1440,120 L0,120 Z"
                    fill="rgba(240, 246, 255, 0.96)"
                  />
                </svg>
              </div>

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

          {/* Step 3: 404 Error Box Pops Up Smoothly After Foam Fills Page */}
          <div className="container not-found-container" key={`card-${animKey}`}>
            <motion.div
              className="not-found-card"
              initial={{ opacity: 0, y: 40, scale: 0.86 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 170,
                damping: 20,
                delay: 2.55,
              }}
            >
              <span className="not-found-badge font-mono">
                <Sparkles size={14} />
                <span>Oops! Full Foam Spill</span>
              </span>

              <div className="not-found-code font-mono">404</div>
              <h1>404 Error — Page Not Found</h1>
              <p className="not-found-desc">
                All our cleaning bottles poured in and foamed up the whole page—but even our
                strongest formula couldn&apos;t find this URL.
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
