import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const carouselItems = [
  { id: 1, src: '/assets/products/S_Clothwash.webp', title: 'Premium Clothwash', tag: 'High-Performance', category: 'Fabric Care', desc: 'Tough on stains, ultra gentle on premium fabrics', tagColor: '#1D4ED8', tagBg: 'rgba(37, 99, 235, 0.12)', tagBorder: 'rgba(37, 99, 235, 0.32)', glow: 'rgba(37, 99, 235, 0.18)' },
  { id: 2, src: '/assets/products/S_Comfort_blue.webp', title: 'Fabric Softener (Blue)', tag: 'Fresh Scent', category: 'Fabric Care', desc: 'Long-lasting morning fragrance for soft garments', tagColor: '#0369A1', tagBg: 'rgba(14, 165, 233, 0.14)', tagBorder: 'rgba(14, 165, 233, 0.35)', glow: 'rgba(14, 165, 233, 0.18)' },
  { id: 3, src: '/assets/products/S_Comfort_pink.webp', title: 'Fabric Softener (Pink)', tag: 'Floral Bloom', category: 'Fabric Care', desc: 'Lush floral freshness engineered for all garments', tagColor: '#BE185D', tagBg: 'rgba(236, 72, 153, 0.12)', tagBorder: 'rgba(236, 72, 153, 0.32)', glow: 'rgba(236, 72, 153, 0.18)' },
  { id: 4, src: '/assets/products/S_Dishwash.webp', title: 'Power Dishwash Gel', tag: 'Instant Grease-Cut', category: 'Kitchen Care', desc: 'Removes stubborn oil & residue in seconds', tagColor: '#B45309', tagBg: 'rgba(245, 158, 11, 0.16)', tagBorder: 'rgba(245, 158, 11, 0.38)', glow: 'rgba(245, 158, 11, 0.2)' },
  { id: 5, src: '/assets/products/S_Floorwash_pink.webp', title: 'Floral Floor Cleaner', tag: 'Deep Clean', category: 'Floor Care', desc: 'Fresh floral cleanliness for everyday floors', tagColor: '#BE123C', tagBg: 'rgba(244, 63, 94, 0.12)', tagBorder: 'rgba(244, 63, 94, 0.32)', glow: 'rgba(244, 63, 94, 0.18)' },
  { id: 6, src: '/assets/products/S_Floorwash_yellow.webp', title: 'Citrus Floor Cleaner', tag: 'Radiant Shine', category: 'Floor Care', desc: 'Refreshing zesty lemon aroma & streak-free shine', tagColor: '#A16207', tagBg: 'rgba(234, 179, 8, 0.18)', tagBorder: 'rgba(234, 179, 8, 0.4)', glow: 'rgba(234, 179, 8, 0.2)' },
  { id: 7, src: '/assets/products/S_Toiletcleaner.webp', title: 'Advanced Toilet Cleaner', tag: 'Thick Gel', category: 'Hygiene & Sanitation', desc: 'Clings to the bowl to lift tough stains and limescale', tagColor: '#1E40AF', tagBg: 'rgba(37, 99, 235, 0.12)', tagBorder: 'rgba(37, 99, 235, 0.32)', glow: 'rgba(37, 99, 235, 0.18)' },
  { id: 8, src: '/assets/products/S_Handwash_green.webp', title: 'Green Apple Handwash', tag: 'Skin Safe', category: 'Hygiene & Sanitation', desc: 'Anti-bacterial formula with moisturizing vitamins', tagColor: '#15803D', tagBg: 'rgba(34, 197, 94, 0.13)', tagBorder: 'rgba(34, 197, 94, 0.35)', glow: 'rgba(34, 197, 94, 0.18)' },
  { id: 9, src: '/assets/products/S_Handwash_pink.webp', title: 'Rose Velvet Handwash', tag: 'Soft Touch', category: 'Hygiene & Sanitation', desc: 'Delicate rose aroma with deep hydration', tagColor: '#BE185D', tagBg: 'rgba(236, 72, 153, 0.12)', tagBorder: 'rgba(236, 72, 153, 0.32)', glow: 'rgba(236, 72, 153, 0.18)' },
  { id: 10, src: '/assets/products/S_Handwash_yellow.webp', title: 'Zesty Lemon Handwash', tag: 'Deep Clean', category: 'Hygiene & Sanitation', desc: 'Protects hands while washing away everyday bacteria', tagColor: '#A16207', tagBg: 'rgba(234, 179, 8, 0.18)', tagBorder: 'rgba(234, 179, 8, 0.4)', glow: 'rgba(234, 179, 8, 0.2)' },
  { id: 11, src: '/assets/products/S_Glasscleaner.webp', title: 'Crystal Glass Cleaner', tag: 'Streak-Free', category: 'Surface Care', desc: 'Mirror finish clarity for glass & windows', tagColor: '#0369A1', tagBg: 'rgba(6, 182, 212, 0.13)', tagBorder: 'rgba(6, 182, 212, 0.35)', glow: 'rgba(6, 182, 212, 0.18)' },
  { id: 12, src: '/assets/products/S_Tilescleaner.webp', title: 'Heavy-Duty Tile Cleaner', tag: 'Deep Clean', category: 'Surface Care', desc: 'Restores tile grout & eliminates hard stains', tagColor: '#B84500', tagBg: 'rgba(255, 109, 0, 0.12)', tagBorder: 'rgba(255, 109, 0, 0.35)', glow: 'rgba(255, 109, 0, 0.18)' },
  { id: 13, src: '/assets/products/S_Phenyol.webp', title: 'Sanitizing Phenyol', tag: 'Industrial Grade', category: 'Floor Care', desc: 'Comprehensive floor disinfectant & deodorizer', tagColor: '#0F766E', tagBg: 'rgba(20, 184, 166, 0.13)', tagBorder: 'rgba(20, 184, 166, 0.35)', glow: 'rgba(20, 184, 166, 0.18)' }
];

const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      handleNext();
    }, 3800); 
    return () => clearInterval(interval);
  }, [currentIndex, isPaused]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % carouselItems.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  };

  const handleDragEnd = (event, info) => {
    if (info.offset.x < -40) {
      handleNext();
    } else if (info.offset.x > 40) {
      handlePrev();
    }
  };

  const currentItem = carouselItems[currentIndex];

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 140 : -140,
      opacity: 0,
      scale: 0.82,
      rotateY: dir > 0 ? 20 : -20
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
    },
    exit: (dir) => ({
      x: dir > 0 ? -140 : 140,
      opacity: 0,
      scale: 0.82,
      rotateY: dir > 0 ? -20 : 20,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
    })
  };

  return (
    <motion.div 
      className="hero-carousel-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="carousel-card glass-panel shine-sweep">
        {/* Glow ambient halo */}
        <div className="carousel-glow-bg" style={{ background: currentItem.glow }} />

        {/* Top Bar */}
        <div className="carousel-top-bar">
          <AnimatePresence mode="wait">
            <motion.button
              key={`tag-${currentIndex}`}
              type="button"
              className="carousel-tag-btn font-mono"
              style={{
                color: currentItem.tagColor,
                backgroundColor: currentItem.tagBg,
                borderColor: currentItem.tagBorder
              }}
              onClick={() => navigate('/products')}
              initial={{ opacity: 0, y: -6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.94 }}
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.22 }}
              aria-label={`Explore ${currentItem.title} (${currentItem.tag})`}
              title={`View ${currentItem.title} in catalog`}
            >
              <span className="carousel-tag-dot" style={{ backgroundColor: currentItem.tagColor }} aria-hidden="true" />
              <span>{currentItem.tag}</span>
              <ArrowUpRight size={13} className="carousel-tag-arrow" aria-hidden="true" />
            </motion.button>
          </AnimatePresence>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button 
              className="pause-toggle-btn"
              onClick={() => setIsPaused(!isPaused)}
              title={isPaused ? "Resume Autoplay" : "Pause Autoplay"}
            >
              {isPaused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          </div>
        </div>

        {/* Floating Product Image with Drag & Auto-play */}
        <div className="carousel-stage">
          <AnimatePresence custom={direction} mode="popLayout">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="carousel-slide-item"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.4}
              onDragEnd={handleDragEnd}
              whileGrab={{ cursor: 'grabbing', scale: 1.03 }}
            >
              {/* Continuous floating animation */}
              <motion.img 
                src={currentItem.src} 
                alt={currentItem.title}
                className="carousel-product-img"
                loading="eager"
                decoding="async"
                fetchpriority="high"
                animate={{ 
                  y: [0, -16, 0],
                  rotate: [0, 1.5, -1.5, 0]
                }}
                transition={{ 
                  duration: 3.8, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Info & Navigation Controls */}
        <div className="carousel-info">
          <AnimatePresence mode="wait">
            <motion.div
              key={`info-${currentIndex}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="carousel-product-title">{currentItem.title}</h3>
              <p className="carousel-product-desc">{currentItem.desc}</p>
            </motion.div>
          </AnimatePresence>

          <div className="carousel-controls">
            <motion.button 
              className="carousel-arrow"
              onClick={handlePrev}
              whileHover={{ scale: 1.15, backgroundColor: "var(--primary-orange)", color: "#FFF" }}
              whileTap={{ scale: 0.9 }}
              aria-label="Previous product"
            >
              <ChevronLeft size={20} />
            </motion.button>

            {/* Dots */}
            <div className="carousel-dots">
              {carouselItems.slice(0, 6).map((_, idx) => (
                <button
                  key={idx}
                  className={`dot ${idx === (currentIndex % 6) ? 'active' : ''}`}
                  onClick={() => {
                    setDirection(idx > (currentIndex % 6) ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <motion.button 
              className="carousel-arrow"
              onClick={handleNext}
              whileHover={{ scale: 1.15, backgroundColor: "var(--primary-orange)", color: "#FFF" }}
              whileTap={{ scale: 0.9 }}
              aria-label="Next product"
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>

          <motion.button
            className="carousel-view-btn shine-sweep font-mono"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => navigate('/products')}
          >
            <span>Explore Full Catalog</span>
            <ArrowRight size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default HeroCarousel;
