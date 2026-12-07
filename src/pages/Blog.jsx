import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { BookOpen, ArrowRight, Clock, MessageSquare } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import './Blog.css';

const categories = ['All', 'Bulk Supply Guide', 'Cost Savings', 'Commercial Hygiene'];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts =
    selectedCategory === 'All'
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <div className="blog-page">
      <Helmet>
        <title>Housekeeping &amp; Bulk Supply Blog | Ponnangai Enterprises</title>
        <meta
          name="description"
          content="Practical guides on 5L bulk cleaning liquids, commercial kitchen hygiene, dilution ratios, and cost savings for hospitals, hotels, offices, and apartments in Chennai."
        />
        <link rel="canonical" href="https://www.ponnangai.com/blog" />
        <meta property="og:title" content="Housekeeping & Bulk Supply Blog | Ponnangai Enterprises" />
        <meta
          property="og:description"
          content="Practical guides on 5L bulk cleaning liquids, commercial kitchen hygiene, and cost savings in Chennai."
        />
        <meta property="og:url" content="https://www.ponnangai.com/blog" />
      </Helmet>

      {/* Hero Header */}
      <section className="blog-hero">
        <div className="container text-center">
          <motion.span
            className="badge-orange mb-2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <BookOpen size={14} />
            <span>Hygiene &amp; Bulk Buying Guides</span>
          </motion.span>
          <motion.h1
            className="section-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
          >
            Practical Tips for <span>Cleaner Spaces &amp; Smarter Bulk Buying</span>
          </motion.h1>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
          >
            Guides written for facility managers, restaurants, hostels, apartments, and households
            across Chennai and Tamil Nadu.
          </motion.p>

          <div className="blog-filter-row" role="tablist" aria-label="Filter blog articles">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`blog-filter-pill font-mono ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="container blog-grid-section">
        <div className="blog-grid">
          {filteredPosts.map((post, idx) => (
            <motion.article
              key={post.slug}
              className="blog-card glass-panel shine-sweep"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <Link to={`/blog/${post.slug}`} className="blog-card-media">
                <img src={post.coverImage} alt={post.coverAlt} loading="lazy" decoding="async" />
              </Link>

              <div className="blog-card-body">
                <div className="blog-card-meta font-mono">
                  <span className="badge-blue">{post.category}</span>
                  <span className="blog-read-time">
                    <Clock size={14} />
                    {post.readTime}
                  </span>
                </div>

                <h2>
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.excerpt}</p>

                <Link to={`/blog/${post.slug}`} className="blog-read-more font-mono">
                  <span>Read Full Guide</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Bulk Quote Banner */}
      <section className="container blog-cta-section">
        <div className="blog-cta-box">
          <span className="badge-orange font-mono">
            <span>Direct Manufacturer Supply</span>
          </span>
          <h2>Need 5L Bulk Cans for Your Facility?</h2>
          <p>
            Talk to our Aynavaram, Chennai team for wholesale pricing on Floor Wash, Dishwash Gel,
            Cloth Wash, Phenyol, Toilet Cleaner, and Handwash.
          </p>
          <div className="blog-cta-actions">
            <a
              href="https://wa.me/917092148969?text=Hi%20Ponnangai%20Enterprises%2C%20I%20would%20like%20to%20enquire%20about%205L%20bulk%20cleaning%20liquids."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessageSquare size={18} />
              <span>Enquire on WhatsApp</span>
            </a>
            <Link to="/products" className="btn btn-outline-light">
              <span>Browse 5L Catalog</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
