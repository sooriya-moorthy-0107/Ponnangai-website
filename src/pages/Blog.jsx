import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { BookOpen, ArrowRight, Clock } from 'lucide-react';
import Modal from '../components/ui/Modal';
import { blogPosts } from '../data/communityData';
import './Community.css';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);

  const categories = ['All', ...new Set(blogPosts.map((post) => post.category))];
  const filteredPosts =
    selectedCategory === 'All'
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <div className="community-page">
      <Helmet>
        <title>Blog &amp; Cleaning Guides | Ponnangai Enterprises</title>
        <meta
          name="description"
          content="Read practical cleaning, dilution, fabric care, and bulk housekeeping guides from Ponnangai Enterprises in Chennai."
        />
        <link rel="canonical" href="https://www.ponnangai.com/blog" />
        <meta property="og:title" content="Blog & Cleaning Guides | Ponnangai Enterprises" />
        <meta
          property="og:description"
          content="Practical commercial and household cleaning tips from Ponnangai Enterprises."
        />
        <meta property="og:url" content="https://www.ponnangai.com/blog" />
      </Helmet>

      <section className="community-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="badge-orange mb-2">
              <BookOpen size={14} /> Hygiene &amp; Housekeeping Insights
            </span>
            <h1 className="section-title">
              Ponnangai <span>Blog &amp; Guides</span>
            </h1>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>
              Practical tips on surface care, fabric longevity, and cost-effective 5L bulk housekeeping.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container community-section">
        <div className="community-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`community-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="blog-grid">
          {filteredPosts.map((post) => (
            <motion.article
              key={post.id}
              className="glass-panel blog-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <div className="blog-card-meta">
                <span
                  className="blog-tag-pill"
                  style={{
                    color: post.tagColor,
                    background: post.tagBg,
                    border: `1px solid ${post.tagBorder}`
                  }}
                >
                  {post.category}
                </span>
                <span className="blog-read-time">
                  <Clock size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} />
                  {post.readTime}
                </span>
              </div>

              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>

              <div className="blog-card-footer">
                <span className="blog-read-time">{post.date}</span>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setActivePost(post)}
                >
                  <span>Read Article</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {activePost && (
        <Modal
          isOpen={!!activePost}
          onClose={() => setActivePost(null)}
          title={activePost.title}
        >
          <div className="blog-modal-body">
            <div className="blog-card-meta">
              <span
                className="blog-tag-pill"
                style={{
                  color: activePost.tagColor,
                  background: activePost.tagBg,
                  border: `1px solid ${activePost.tagBorder}`
                }}
              >
                {activePost.category}
              </span>
              <span className="blog-read-time">
                {activePost.date} &middot; {activePost.readTime}
              </span>
            </div>
            {activePost.content.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Blog;
