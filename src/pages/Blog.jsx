import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  BookOpen,
  ArrowRight,
  Sparkles,
  MessageSquare,
  Search,
  ChevronDown,
} from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import './Blog.css';

const INITIAL_POSTS = 6; // 2 rows of 3 cards
const LOAD_MORE_STEP = 6; // +2 rows per click

const categories = [
  'All',
  'Bulk & Facility',
  'Floor & Phenyol',
  'Laundry & Fabric',
  'Kitchen & Dishwash',
  'Bathroom & Tiles',
  'Glass & Surfaces',
  'Handwash & Hygiene',
  'Chennai & Wholesale',
  'Refill & Eco Care',
  'Comparisons & FAQs',
];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_POSTS);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setVisibleCount(INITIAL_POSTS);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setVisibleCount(INITIAL_POSTS);
  };

  return (
    <div className="blog-page">
      <Helmet>
        <title>Housekeeping &amp; Bulk Supply Blog (100 Guides) | Ponnangai Enterprises</title>
        <meta
          name="description"
          content="Explore 100 practical guides on 5L bulk cleaning liquids, home laundry, kitchen hygiene, bathroom tile care, dilution ratios, and wholesale supply in Chennai."
        />
        <link rel="canonical" href="https://www.ponnangai.com/blog" />
        <meta property="og:title" content="Housekeeping & Bulk Supply Blog | Ponnangai Enterprises" />
        <meta
          property="og:description"
          content="100 practical guides on 5L bulk cleaning liquids, home cleaning, and wholesale supply in Chennai."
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
            <span>{blogPosts.length} Hygiene &amp; Bulk Buying Guides</span>
          </motion.span>
          <motion.h1
            className="section-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
          >
            Practical Tips for <span>Cleaner Spaces &amp; Smarter Buying</span>
          </motion.h1>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
          >
            Guides written for facility managers, restaurants, hostels, apartments, retailers, and
            households across Chennai and Tamil Nadu.
          </motion.p>

          {/* Search Input */}
          <div className="blog-search-wrap">
            <Search size={18} className="blog-search-icon" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search guides (e.g. 5L, toilet, monsoon, dishwash, Chennai)..."
              aria-label="Search blog guides"
              className="blog-search-input"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="blog-filter-row" role="tablist" aria-label="Filter blog articles">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`blog-filter-pill font-mono ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="blog-results-count font-mono">
            Showing {visiblePosts.length} of {filteredPosts.length} guides
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="container blog-grid-section">
        {visiblePosts.length === 0 ? (
          <div className="blog-empty-state glass-panel">
            <p>No guides matched &ldquo;{searchQuery}&rdquo;. Try another keyword or reset filters.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setVisibleCount(INITIAL_POSTS);
              }}
            >
              Show All {blogPosts.length} Guides
            </button>
          </div>
        ) : (
          <div className="blog-grid">
            {visiblePosts.map((post, idx) => (
              <motion.article
                key={post.slug}
                className="blog-card glass-panel shine-sweep"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min((idx % LOAD_MORE_STEP) * 0.05, 0.25) }}
                whileHover={{ y: -6 }}
              >
                <Link to={`/blog/${post.slug}`} className="blog-card-media">
                  <img src={post.coverImage} alt={post.coverAlt} loading="lazy" decoding="async" />
                </Link>

                <div className="blog-card-body">
                  <div className="blog-card-meta font-mono">
                    <span className="badge-blue">{post.category}</span>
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
        )}

        {/* Load More Button */}
        {hasMore && (
          <div className="blog-load-more-wrap">
            <button
              type="button"
              className="btn btn-outline-orange blog-load-more-btn"
              onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
            >
              <span>Load More Guides ({filteredPosts.length - visiblePosts.length} remaining)</span>
              <ChevronDown size={18} />
            </button>
          </div>
        )}
      </section>

      {/* Bulk Quote Banner */}
      <section className="container blog-cta-section">
        <div className="blog-cta-box">
          <span className="badge-orange font-mono">
            <Sparkles size={14} />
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
