import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Award, ShieldCheck, Droplets, ArrowRight, Zap, 
  CheckCircle2, Factory, ExternalLink, X, MessageSquare,
  Star, MapPin, BookOpen, ChevronLeft, ChevronRight, Clock
} from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import HeroCarousel from '../components/HeroCarousel';
import Modal from '../components/ui/Modal';
import { googleBranches, blogPosts } from '../data/communityData';
import './Home.css';

const allProducts = [
  { id: 1, name: 'Cloth Wash', img: '/assets/products/S_Clothwash.webp', category: 'Fabric Care', desc: 'Tough stain remover & color protection', tagColor: '#7DD3FC', tagBg: 'rgba(56, 189, 248, 0.16)', tagBorder: 'rgba(125, 211, 252, 0.5)' },
  { id: 2, name: 'Comfort Blue', img: '/assets/products/S_Comfort_blue.webp', category: 'Fabric Softener', desc: 'Long-lasting morning ocean freshness', tagColor: '#93C5FD', tagBg: 'rgba(59, 130, 246, 0.2)', tagBorder: 'rgba(147, 197, 253, 0.55)' },
  { id: 3, name: 'Comfort Pink', img: '/assets/products/S_Comfort_pink.webp', category: 'Fabric Softener', desc: 'Lush floral bloom fragrance', tagColor: '#F9A8D4', tagBg: 'rgba(244, 114, 182, 0.18)', tagBorder: 'rgba(249, 168, 212, 0.55)' },
  { id: 4, name: 'Dishwash Gel', img: '/assets/products/S_Dishwash.webp', category: 'Kitchen Care', desc: 'Instant grease removal & shine', tagColor: '#86EFAC', tagBg: 'rgba(34, 197, 94, 0.18)', tagBorder: 'rgba(134, 239, 172, 0.5)' },
  { id: 5, name: 'Floor Wash (Pink)', img: '/assets/products/S_Floorwash_pink.webp', category: 'Floor Care', desc: 'Deep floor cleaning with a lasting floral scent', tagColor: '#FDA4AF', tagBg: 'rgba(244, 63, 94, 0.18)', tagBorder: 'rgba(253, 164, 175, 0.55)' },
  { id: 6, name: 'Floor Wash (Yellow)', img: '/assets/products/S_Floorwash_yellow.webp', category: 'Floor Care', desc: 'Citrus lemon fresh shine', tagColor: '#FDE047', tagBg: 'rgba(234, 179, 8, 0.18)', tagBorder: 'rgba(253, 224, 71, 0.55)' },
  { id: 7, name: 'Toilet Cleaner', img: '/assets/products/S_Toiletcleaner.webp', category: 'Sanitation', desc: 'Thick gel formula for tough stain removal', tagColor: '#5EEAD4', tagBg: 'rgba(20, 184, 166, 0.18)', tagBorder: 'rgba(94, 234, 212, 0.5)' },
  { id: 8, name: 'Handwash (Green)', img: '/assets/products/S_Handwash_green.webp', category: 'Personal Hygiene', desc: 'Green apple antibacterial moisture', tagColor: '#6EE7B7', tagBg: 'rgba(16, 185, 129, 0.18)', tagBorder: 'rgba(110, 231, 183, 0.5)' },
  { id: 9, name: 'Handwash (Pink)', img: '/assets/products/S_Handwash_pink.webp', category: 'Personal Hygiene', desc: 'Rose floral soft hand protection', tagColor: '#F472B6', tagBg: 'rgba(236, 72, 153, 0.18)', tagBorder: 'rgba(244, 114, 182, 0.55)' },
  { id: 10, name: 'Handwash (Yellow)', img: '/assets/products/S_Handwash_yellow.webp', category: 'Personal Hygiene', desc: 'Lemon zesty clean antibacterial', tagColor: '#FCD34D', tagBg: 'rgba(245, 158, 11, 0.18)', tagBorder: 'rgba(252, 211, 77, 0.55)' },
  { id: 11, name: 'Glass Cleaner', img: '/assets/products/S_Glasscleaner.webp', category: 'Surface Care', desc: 'Streak-free crystal clear shine', tagColor: '#67E8F9', tagBg: 'rgba(6, 182, 212, 0.18)', tagBorder: 'rgba(103, 232, 249, 0.55)' },
  { id: 12, name: 'Tiles Cleaner', img: '/assets/products/S_Tilescleaner.webp', category: 'Surface Care', desc: 'Deep stain tile & grout restorer', tagColor: '#FDBA74', tagBg: 'rgba(249, 115, 22, 0.18)', tagBorder: 'rgba(253, 186, 116, 0.55)' },
  { id: 13, name: 'Phenyol Cleaner', img: '/assets/products/S_Phenyol.webp', category: 'Disinfectant', desc: 'Industrial floor sanitizer & freshener', tagColor: '#C4B5FD', tagBg: 'rgba(139, 92, 246, 0.18)', tagBorder: 'rgba(196, 181, 253, 0.55)' }
];

const bulkItems = [
  { id: 101, name: '5L Clothwash Can', img: '/assets/products/5L_Clothwash.webp', category: 'Bulk Can', desc: 'Industrial capacity for commercial laundries', tagColor: '#7DD3FC', tagBg: 'rgba(56, 189, 248, 0.16)', tagBorder: 'rgba(125, 211, 252, 0.5)' },
  { id: 102, name: '5L Comfort Blue', img: '/assets/products/5L_Comfort_blue.webp', category: 'Bulk Can', desc: '5 Litres long lasting fabric conditioner', tagColor: '#93C5FD', tagBg: 'rgba(59, 130, 246, 0.2)', tagBorder: 'rgba(147, 197, 253, 0.55)' },
  { id: 103, name: '5L Comfort Pink', img: '/assets/products/5L_Comfort_pink.webp', category: 'Bulk Can', desc: '5 Litres floral fabric conditioner', tagColor: '#F9A8D4', tagBg: 'rgba(244, 114, 182, 0.18)', tagBorder: 'rgba(249, 168, 212, 0.55)' },
  { id: 104, name: '5L Dishwash Can', img: '/assets/products/5L_Dishwash.webp', category: 'Bulk Can', desc: 'Commercial restaurant grade dishwash gel', tagColor: '#86EFAC', tagBg: 'rgba(34, 197, 94, 0.18)', tagBorder: 'rgba(134, 239, 172, 0.5)' },
  { id: 105, name: '5L Floorwash (Pink)', img: '/assets/products/5L_Floowcelaner_pink.webp', category: 'Bulk Can', desc: 'Heavy duty floor disinfectant liquid', tagColor: '#FDA4AF', tagBg: 'rgba(244, 63, 94, 0.18)', tagBorder: 'rgba(253, 164, 175, 0.55)' },
  { id: 106, name: '5L Floorwash (Yellow)', img: '/assets/products/5L_Floorcleaner_yellow.webp', category: 'Bulk Can', desc: 'Lemon fresh floor cleaning liquid 5L', tagColor: '#FDE047', tagBg: 'rgba(234, 179, 8, 0.18)', tagBorder: 'rgba(253, 224, 71, 0.55)' },
  { id: 107, name: '5L Toilet Cleaner', img: '/assets/products/5L_Toiletcleaner.webp', category: 'Bulk Can', desc: 'Bulk toilet sanitizer for institutions', tagColor: '#5EEAD4', tagBg: 'rgba(20, 184, 166, 0.18)', tagBorder: 'rgba(94, 234, 212, 0.5)' }
];

const Home = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [blogIdx, setBlogIdx] = useState(0);
  const navigate = useNavigate();

  const activeBranch = googleBranches[reviewIdx];
  const activeBlog = blogPosts[blogIdx];

  const fadeInUp = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const handleCardClick = (product) => {
    setSelectedProduct(product);
  };

  return (
    <div className="home-page">
      <Helmet>
        <title>Ponnangai Enterprises | Premium Housekeeping & Cleaning Products</title>
        <meta name="description" content="Manufacturer of high-quality housekeeping products, industrial cleaning liquids, and bulk supplies in Chennai." />
        <link rel="canonical" href="https://www.ponnangai.com/" />
        <meta property="og:title" content="Ponnangai Enterprises | Premium Housekeeping & Cleaning Products" />
        <meta property="og:description" content="Manufacturer of high-quality housekeeping products, industrial cleaning liquids, and bulk supplies in Chennai." />
        <meta property="og:url" content="https://www.ponnangai.com/" />
      </Helmet>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-elements">
          <motion.div 
            className="hero-blob blob-orange"
            animate={{ 
              scale: [1, 1.25, 1],
              opacity: [0.3, 0.5, 0.3],
              x: [0, 30, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="hero-blob blob-blue"
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.25, 0.45, 0.25],
              y: [0, -40, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="container hero-content">
          <div className="hero-grid">
            <motion.div 
              className="hero-text"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp}>
                <span className="badge-orange hero-badge font-mono">
                  <Zap size={14} /> Industrial & Household Hygiene &middot; Chennai, India
                </span>
              </motion.div>

              <motion.h1 variants={fadeInUp} className="hero-title">
                Engineered For <span>Brilliant Cleanliness</span> & Radiant Hygiene
              </motion.h1>

              <motion.p variants={fadeInUp} className="hero-description">
                High-performance cleaning solutions, fabric softeners, dishwash gels, and floor sanitizers manufactured for unmatched shine, germ protection, and long-lasting freshness.
              </motion.p>

              <motion.div variants={fadeInUp} className="hero-actions">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/products" className="btn btn-primary shine-sweep">
                    <span>Explore Products</span>
                    <ArrowRight size={18} />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/contact" className="btn btn-outline">
                    <span>Bulk Enquiry</span>
                  </Link>
                </motion.div>
              </motion.div>

              <motion.div variants={fadeInUp} className="hero-trust-row">
                <div className="trust-item">
                  <CheckCircle2 size={18} className="trust-icon" />
                  <span>Quality Tested Batches</span>
                </div>
                <div className="trust-item">
                  <CheckCircle2 size={18} className="trust-icon" />
                  <span>Direct Factory Rates</span>
                </div>
              </motion.div>
            </motion.div>

            <HeroCarousel />
          </div>
        </div>
      </section>

      {/* Trust Strip (§5 IA) */}
      <section className="trust-strip-section">
        <div className="container">
          <motion.div 
            className="trust-strip glass-pill"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="trust-pill-item">
              <span className="utility-label-orange">Experience</span>
              <span className="trust-pill-text font-mono">10+ Years in Hygiene</span>
            </div>
            <div className="trust-pill-divider" />
            <div className="trust-pill-item">
              <span className="utility-label">Catalog</span>
              <span className="trust-pill-text font-mono">13+ Specialized Formulations</span>
            </div>
            <div className="trust-pill-divider" />
            <div className="trust-pill-item">
              <span className="utility-label-orange">Supply Chain</span>
              <span className="trust-pill-text font-mono">Pan-India Direct Bulk Rates</span>
            </div>
            <div className="trust-pill-divider" />
            <div className="trust-pill-item">
              <span className="utility-label">Quality</span>
              <span className="trust-pill-text font-mono">Batch-Tested Formulations</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Product Categories Grid (§5 IA: What We Make) */}
      <section className="section categories-section">
        <div className="watermark-p" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div 
            className="text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
          >
            <h2 className="section-title">What <span>We Make</span></h2>
            <p className="section-subtitle">
              Engineered across five core sanitation and sensory lines for domestic and commercial powerhouses.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-3 categories-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} whileHover={{ y: -8 }} className="category-card glass-panel shine-sweep">
              <div className="cat-icon-wrapper icon-orange"><Droplets size={28} /></div>
              <h3>Fabric Care</h3>
              <p>Tough stain removing clothwashes and lush floral & ocean morning fabric conditioners.</p>
              <Link to="/products" className="cat-link font-mono">View Range &rarr;</Link>
            </motion.div>

            <motion.div variants={fadeInUp} whileHover={{ y: -8 }} className="category-card glass-panel shine-sweep">
              <div className="cat-icon-wrapper icon-blue"><Award size={28} /></div>
              <h3>Kitchen Care</h3>
              <p>Concentrated lemon dishwash gels that cut through stubborn oil and rinse clean without leaving film behind.</p>
              <Link to="/products" className="cat-link font-mono">View Range &rarr;</Link>
            </motion.div>

            <motion.div variants={fadeInUp} whileHover={{ y: -8 }} className="category-card glass-panel shine-sweep">
              <div className="cat-icon-wrapper icon-orange"><ShieldCheck size={28} /></div>
              <h3>Floor Care</h3>
              <p>Multi-surface floor cleaners and industrial phenyol formulated for thorough daily mopping and fresh-smelling spaces.</p>
              <Link to="/products" className="cat-link font-mono">View Range &rarr;</Link>
            </motion.div>

            <motion.div variants={fadeInUp} whileHover={{ y: -8 }} className="category-card glass-panel shine-sweep">
              <div className="cat-icon-wrapper icon-blue"><CheckCircle2 size={28} /></div>
              <h3>Hygiene & Sanitation</h3>
              <p>Gentle, moisturizing handwashes and thick gel toilet cleaners built for everyday home and commercial use.</p>
              <Link to="/products" className="cat-link font-mono">View Range &rarr;</Link>
            </motion.div>

            <motion.div variants={fadeInUp} whileHover={{ y: -8 }} className="category-card glass-panel shine-sweep">
              <div className="cat-icon-wrapper icon-orange"><Zap size={28} /></div>
              <h3>Surface Care</h3>
              <p>Crystal clear glass cleaners and heavy-duty tile grout restoration liquids.</p>
              <Link to="/products" className="cat-link font-mono">View Range &rarr;</Link>
            </motion.div>

            <motion.div variants={fadeInUp} whileHover={{ y: -8 }} className="category-card glass-card-dark shine-sweep" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
              <span className="badge-orange mb-2 font-mono">Bulk Supply</span>
              <h3 style={{ color: '#fff', marginBottom: '8px' }}>Need 5L Commercial Cans?</h3>
              <p style={{ color: '#CBD5E1', marginBottom: '16px' }}>Direct factory rates for hospitals, hotels, laundries, and institutions.</p>
              <Link to="/contact" className="btn btn-primary btn-sm shine-sweep w-full">Bulk Enquiry &rarr;</Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CONTINUOUS RUNNING ANIMATION SLIDES - DEEP SAPPHIRE & ORANGE GLOW STYLING */}
      <section className="section running-slides-section">
        <div className="running-ambient-spotlight-1" />
        <div className="running-ambient-spotlight-2" />

        <div className="container">
          <motion.div 
            className="running-section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
          >
            <h2 className="section-title">Explore Our <span>Running Product Slides</span></h2>
            <p className="section-subtitle">
              Hover over any slide to pause and inspect, or click any product card for instant details and bulk inquiry options.
            </p>
          </motion.div>
        </div>

        {/* Track 1: Retail Products (Moving Left) */}
        <div className="marquee-wrapper">
          <div className="marquee-container">
            <div className="marquee-track-left">
              {[...allProducts, ...allProducts].map((item, idx) => (
                <motion.div 
                  key={`track1-${idx}`}
                  className="running-slide-card"
                  whileHover={{ scale: 1.08, y: -8, boxShadow: "0 20px 40px rgba(255, 109, 0, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onClick={() => handleCardClick(item)}
                >
                  <div className="running-slide-img-box">
                    <motion.img 
                      src={item.img} 
                      alt={item.name} 
                      loading="lazy"
                      decoding="async"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                  <div className="running-slide-info">
                    <span
                      className="bulk-tag-badge"
                      style={{
                        '--tag-color': item.tagColor,
                        '--tag-bg': item.tagBg,
                        '--tag-border': item.tagBorder
                      }}
                    >
                      {item.category}
                    </span>
                    <h4 className="slide-title">{item.name}</h4>
                    <span className="slide-click-hint">Click to inspect →</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Track 2: Bulk 5L Cans (Moving Right) */}
        <div className="marquee-wrapper" style={{ marginTop: '1.75rem' }}>
          <div className="marquee-container">
            <div className="marquee-track-right">
              {[...bulkItems, ...bulkItems].map((item, idx) => (
                <motion.div 
                  key={`track2-${idx}`}
                  className="running-slide-card bulk-card"
                  whileHover={{ scale: 1.08, y: -8, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onClick={() => handleCardClick(item)}
                >
                  <div className="running-slide-img-box">
                    <motion.img 
                      src={item.img} 
                      alt={item.name} 
                      loading="lazy"
                      decoding="async"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                  <div className="running-slide-info">
                    <span
                      className="bulk-tag-badge"
                      style={{
                        '--tag-color': item.tagColor,
                        '--tag-bg': item.tagBg,
                        '--tag-border': item.tagBorder
                      }}
                    >
                      {item.category}
                    </span>
                    <h4 className="slide-title">{item.name}</h4>
                    <span className="slide-click-hint">Click for bulk details →</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Grid */}
      <section className="section features-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            The Ponnangai Standard in <span>Hygiene Excellence</span>
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            Formulated using high-grade ingredients to deliver spotless results, pleasant aromas, and maximum safety for all surfaces.
          </motion.p>

          <motion.div 
            className="grid grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            <motion.div 
              className="feature-card glass-panel" 
              variants={fadeInUp}
              whileHover={{ y: -8, boxShadow: "0 20px 40px var(--primary-orange-glow)" }}
              drag
              dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
              dragElastic={0.1}
            >
              <div className="feature-icon icon-orange"><Award size={32} /></div>
              <h3>Unmatched Surface Shine</h3>
              <p>Specialized formulations cut through tough grease, grime, and hard water stains instantly leaving streak-free brightness.</p>
            </motion.div>

            <motion.div 
              className="feature-card glass-panel" 
              variants={fadeInUp}
              whileHover={{ y: -8, boxShadow: "0 20px 40px var(--deep-blue-glow)" }}
              drag
              dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
              dragElastic={0.1}
            >
              <div className="feature-icon icon-blue"><ShieldCheck size={32} /></div>
              <h3>Built for Everyday Hygiene</h3>
              <p>Formulated for busy commercial spaces and homes alike—cleans deeply without leaving harsh chemical fumes behind.</p>
            </motion.div>

            <motion.div 
              className="feature-card glass-panel" 
              variants={fadeInUp}
              whileHover={{ y: -8, boxShadow: "0 20px 40px var(--primary-orange-glow)" }}
              drag
              dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
              dragElastic={0.1}
            >
              <div className="feature-icon icon-orange"><Droplets size={32} /></div>
              <h3>Fresh Long-Lasting Scent</h3>
              <p>Infused with refreshing ocean, rose, apple, and citrus notes that transform any room into a delightfully clean sanctuary.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Enterprise Stats Bar */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid grid-cols-4">
            <motion.div className="stat-card" whileHover={{ scale: 1.05 }}>
              <div className="stat-number font-mono">13+</div>
              <div className="stat-label">Specialized Products</div>
            </motion.div>
            <motion.div className="stat-card" whileHover={{ scale: 1.05 }}>
              <div className="stat-number font-mono">Batch</div>
              <div className="stat-label">Quality Checked</div>
            </motion.div>
            <motion.div className="stat-card" whileHover={{ scale: 1.05 }}>
              <div className="stat-number font-mono">5L / Retail</div>
              <div className="stat-label">Flexible Pack Sizes</div>
            </motion.div>
            <motion.div className="stat-card" whileHover={{ scale: 1.05 }}>
              <div className="stat-number font-mono">Fast</div>
              <div className="stat-label">Bulk Order Delivery</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials & Certifications Strip (§5 IA) */}
      <section className="section testimonials-section">
        <div className="container">
          <motion.div 
            className="testimonial-card glass-panel--elevated text-center mx-auto"
            style={{ maxWidth: '820px', padding: '3.5rem 2.5rem' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <p className="font-mono" style={{ color: 'var(--orange-700)', fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.75rem', fontWeight: 600 }}>Why Businesses &amp; Homes Choose Us</p>
            <h3 style={{ fontSize: '1.85rem', color: 'var(--deep-blue)', marginBottom: '1.25rem', lineHeight: 1.4 }}>
              Consistent quality, honest factory pricing, and 5L bulk cans built for daily commercial and household cleaning across Chennai.
            </h3>
            <div className="testimonial-author">
              <h4 style={{ color: 'var(--orange-700)', margin: 0, fontWeight: 700 }}>Ponnangai Enterprises</h4>
              <p className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>Manufactured in Aynavaram, Chennai</p>
            </div>

            <div className="cert-strip-wrapper">
              <p className="utility-label mb-2" style={{ color: 'var(--blue-700)' }}>Our Manufacturing Standards</p>
              <div className="cert-badges-row">
                <span className="glass-pill cert-pill font-mono"><ShieldCheck size={16} className="icon-orange" /> Batch-Tested Quality</span>
                <span className="glass-pill cert-pill font-mono"><Factory size={16} className="icon-blue" /> Direct Factory Supply</span>
                <span className="glass-pill cert-pill font-mono"><CheckCircle2 size={16} className="icon-orange" /> Gentle &amp; Surface-Safe</span>
                <span className="glass-pill cert-pill font-mono"><Zap size={16} className="icon-blue" /> Reliable Raw Materials</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Google Reviews Carousel (All 3 Chennai Locations) */}
      <section className="section home-community-section">
        <div className="container">
          <div className="home-carousel-header">
            <div>
              <span className="badge-orange mb-2"><Star size={14} /> 3 Chennai Locations on Google</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '0.4rem' }}>
                Google Reviews &amp; <span>Branches</span>
              </h2>
              <p className="section-subtitle" style={{ textAlign: 'left', margin: 0 }}>
                Explore verified Google Business profiles across Aynavaram, Amjikarai, and Kolathur.
              </p>
            </div>
            <Link to="/blog#reviews" className="btn btn-outline">
              <span>All Reviews</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="glass-panel home-spotlight-carousel">
            <div className="home-spotlight-body">
              <div className="home-spotlight-meta">
                <span className="home-google-pill">Google Business Profile</span>
                <div className="home-stars-row" aria-label="5 stars on Google">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={16} fill="#F59E0B" color="#F59E0B" />
                  ))}
                </div>
              </div>

              <h3 className="home-spotlight-title">{activeBranch.name}</h3>
              <p className="home-spotlight-desc">{activeBranch.highlight}</p>
              <p className="home-spotlight-address">
                <MapPin size={16} style={{ color: activeBranch.accent, flexShrink: 0 }} />
                <span>{activeBranch.address}</span>
              </p>

              <div className="home-spotlight-actions">
                <a
                  href={activeBranch.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>View Google Reviews</span>
                  <ExternalLink size={16} />
                </a>
                <Link to="/blog#reviews" className="btn btn-outline">
                  <span>Compare All 3 Branches</span>
                </Link>
              </div>
            </div>

            <div className="home-carousel-nav">
              <button
                type="button"
                className="home-carousel-arrow"
                aria-label="Previous branch review"
                onClick={() => setReviewIdx((prev) => (prev - 1 + googleBranches.length) % googleBranches.length)}
              >
                <ChevronLeft size={20} />
              </button>
              <div className="home-carousel-dots">
                {googleBranches.map((branch, idx) => (
                  <button
                    key={branch.id}
                    type="button"
                    aria-label={`Show ${branch.shortLabel}`}
                    className={`home-carousel-dot ${idx === reviewIdx ? 'active' : ''}`}
                    onClick={() => setReviewIdx(idx)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="home-carousel-arrow"
                aria-label="Next branch review"
                onClick={() => setReviewIdx((prev) => (prev + 1) % googleBranches.length)}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog & Cleaning Guides Carousel */}
      <section className="section home-blog-section">
        <div className="container">
          <div className="home-carousel-header">
            <div>
              <span className="badge-blue mb-2"><BookOpen size={14} /> Hygiene &amp; Bulk Guides</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '0.4rem' }}>
                Latest From Our <span>Blog</span>
              </h2>
              <p className="section-subtitle" style={{ textAlign: 'left', margin: 0 }}>
                Practical dilution, floor care, and bulk housekeeping tips from our Chennai team.
              </p>
            </div>
            <Link to="/blog" className="btn btn-outline">
              <span>View All Articles</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="glass-panel home-spotlight-carousel">
            <div className="home-spotlight-body">
              <div className="home-spotlight-meta">
                <span
                  className="bulk-tag-badge"
                  style={{
                    '--tag-color': activeBlog.tagColor,
                    '--tag-bg': activeBlog.tagBg,
                    '--tag-border': activeBlog.tagBorder,
                    marginBottom: 0
                  }}
                >
                  {activeBlog.category}
                </span>
                <span className="home-blog-time">
                  <Clock size={14} />
                  <span>{activeBlog.readTime} &middot; {activeBlog.date}</span>
                </span>
              </div>

              <h3 className="home-spotlight-title">{activeBlog.title}</h3>
              <p className="home-spotlight-desc">{activeBlog.excerpt}</p>

              <div className="home-spotlight-actions">
                <Link to="/blog" className="btn btn-primary">
                  <span>Read Full Guide</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="home-carousel-nav">
              <button
                type="button"
                className="home-carousel-arrow"
                aria-label="Previous blog post"
                onClick={() => setBlogIdx((prev) => (prev - 1 + blogPosts.length) % blogPosts.length)}
              >
                <ChevronLeft size={20} />
              </button>
              <div className="home-carousel-dots">
                {blogPosts.map((post, idx) => (
                  <button
                    key={post.id}
                    type="button"
                    aria-label={`Show ${post.title}`}
                    className={`home-carousel-dot ${idx === blogIdx ? 'active' : ''}`}
                    onClick={() => setBlogIdx(idx)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="home-carousel-arrow"
                aria-label="Next blog post"
                onClick={() => setBlogIdx((prev) => (prev + 1) % blogPosts.length)}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Interactive Modal for Clicked Running Slide */}
      {selectedProduct && (
        <Modal 
          isOpen={!!selectedProduct} 
          onClose={() => setSelectedProduct(null)}
          title={selectedProduct.name}
        >
          <div className="product-modal-content">
            <div className="modal-img-container">
              <motion.img 
                src={selectedProduct.img} 
                alt={selectedProduct.name} 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <div className="modal-details">
              <span className="badge-orange">{selectedProduct.category}</span>
              <h3>{selectedProduct.name}</h3>
              <p>{selectedProduct.desc}</p>
              <div className="modal-actions">
                <a 
                  href={`https://wa.me/917550095969?text=Hi, I want to enquire about ${encodeURIComponent(selectedProduct.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <MessageSquare size={18} />
                  <span>Enquire on WhatsApp</span>
                </a>
                <button 
                  className="btn btn-outline"
                  onClick={() => {
                    setSelectedProduct(null);
                    navigate('/products');
                  }}
                >
                  <ExternalLink size={18} />
                  <span>View All Variants</span>
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Home;
