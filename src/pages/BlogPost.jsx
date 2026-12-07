import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowRight, Clock, Calendar, MessageSquare, HelpCircle, Package } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import NotFound from './NotFound';
import './Blog.css';

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return <NotFound />;
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug);
  const canonicalUrl = `https://www.ponnangai.com/blog/${post.slug}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    image: `https://www.ponnangai.com${post.coverImage}`,
    datePublished: post.publishedDate,
    dateModified: post.publishedDate,
    author: {
      '@type': 'Organization',
      name: 'Ponnangai Enterprises',
      url: 'https://www.ponnangai.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Ponnangai Enterprises',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.ponnangai.com/assets/logo.png',
      },
    },
    mainEntityOfPage: canonicalUrl,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <div className="blog-post-page">
      <Helmet>
        <title>{post.metaTitle}</title>
        <meta name="description" content={post.metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.metaTitle} />
        <meta property="og:description" content={post.metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={`https://www.ponnangai.com${post.coverImage}`} />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <article className="container blog-article-container">
        <Link to="/blog" className="blog-back-link font-mono">
          <ArrowLeft size={16} />
          <span>Back to All Guides</span>
        </Link>

        <header className="blog-article-header">
          <div className="blog-card-meta font-mono">
            <span className="badge-orange">{post.category}</span>
            <span className="blog-read-time">
              <Calendar size={14} />
              {post.publishedDate}
            </span>
            <span className="blog-read-time">
              <Clock size={14} />
              {post.readTime}
            </span>
          </div>

          <h1>{post.title}</h1>
          <p className="blog-article-lead">{post.excerpt}</p>
        </header>

        <div className="blog-article-hero-card glass-panel">
          <img src={post.coverImage} alt={post.coverAlt} />
        </div>

        {/* Quick Reference / Dilution Table */}
        <section className="blog-quick-table glass-panel">
          <h2 className="font-mono">Quick Reference Guide</h2>
          <div className="quick-rows">
            {post.highlights.map((row, idx) => (
              <div key={idx} className="quick-row">
                <div className="quick-label">{row.label}</div>
                <div className="quick-ratio font-mono">{row.ratio}</div>
                <div className="quick-best">{row.bestFor}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Article Sections */}
        <div className="blog-article-body">
          {post.sections.map((section, idx) => (
            <section key={idx} className="blog-section-block">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </section>
          ))}
        </div>

        {/* Mentioned Products Links */}
        {post.products && post.products.length > 0 && (
          <section className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.85rem', color: 'var(--deep-blue)' }}>
              Products Mentioned in This Guide
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              {post.products.map((item, idx) => (
                <Link key={idx} to={item.to} className="btn btn-outline btn-sm">
                  <Package size={15} aria-hidden="true" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQs Section */}
        <section className="blog-faq-section glass-panel">
          <div className="blog-faq-header">
            <HelpCircle size={22} className="icon-orange" />
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="blog-faq-list">
            {post.faqs.map((faq, idx) => (
              <div key={idx} className="blog-faq-item">
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Conversion CTA */}
        <div className="blog-cta-box" style={{ marginTop: '3rem' }}>
          <h2>Order Direct from Ponnangai Enterprises</h2>
          <p>
            Available in 5L Bulk Cans, Refill Packs, and Retail Bottles across Chennai &amp; Tamil
            Nadu.
          </p>
          <div className="blog-cta-actions">
            <a
              href={`https://wa.me/917092148969?text=${encodeURIComponent(
                `Hi Ponnangai Enterprises, I read "${post.title}" and would like bulk pricing details.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessageSquare size={18} />
              <span>Request Bulk Quote</span>
            </a>
            <Link to="/products" className="btn btn-outline-light">
              <span>View All Products</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* Related Guides */}
        <section className="blog-related-section">
          <h2>More B2B &amp; Bulk Guides</h2>
          <div className="blog-related-grid">
            {relatedPosts.map((rel) => (
              <Link key={rel.slug} to={`/blog/${rel.slug}`} className="blog-related-card glass-panel">
                <span className="badge-blue font-mono">{rel.category}</span>
                <h3>{rel.title}</h3>
                <span className="blog-read-more font-mono">
                  <span>Read Guide</span>
                  <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
};

export default BlogPost;
