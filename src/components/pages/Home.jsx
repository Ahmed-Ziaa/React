import React, { useState, useEffect, useCallback } from "react";
import "./Home.css";

/* ─── DATA ───────────────────────────────────────────── */
const slides = [
  {
    id: 1,
    eyebrow: "New Arrivals 2025",
    titleLine1: "Curated for the",
    titleHighlight: "Discerning",
    titleLine2: "Few",
    desc: "Discover our hand-selected collection of luxury essentials — where craftsmanship meets modern refinement.",
    btnPrimary: "Explore Collection",
    btnGhost: "View Lookbook",
    decoIcon: "◇",
    className: "slide-1",
  },
  {
    id: 2,
    eyebrow: "Limited Season Offer",
    titleLine1: "Elegance at",
    titleHighlight: "Half",
    titleLine2: "the Price",
    desc: "Exceptional quality shouldn't be a luxury. Our seasonal sale brings the finest pieces within reach.",
    btnPrimary: "Shop the Sale",
    btnGhost: "See All Deals",
    decoIcon: "◈",
    className: "slide-2",
  },
  {
    id: 3,
    eyebrow: "Complimentary Shipping",
    titleLine1: "Delivered with",
    titleHighlight: "Care",
    titleLine2: "Worldwide",
    desc: "Every order wrapped with precision and shipped with white-glove care — free on all purchases above $50.",
    btnPrimary: "Start Shopping",
    btnGhost: "Track My Order",
    decoIcon: "◉",
    className: "slide-3",
  },
];

const products = [
  {
    id: 1,
    category: "Audio",
    name: "Obsidian Pro Headphones",
    price: "$89",
    oldPrice: "$129",
    badge: "Sale",
    badgeClass: "badge-sale",
    icon: "🎧",
  },
  {
    id: 2,
    category: "Wearables",
    name: "Lumière Smart Watch",
    price: "$199",
    oldPrice: null,
    badge: null,
    icon: "⌚",
  },
  {
    id: 3,
    category: "Mobile",
    name: "Éclat Ultra Smartphone",
    price: "$549",
    oldPrice: null,
    badge: "New",
    badgeClass: "badge-new",
    icon: "📱",
  },
  {
    id: 4,
    category: "Computing",
    name: "Atelier Laptop 15″",
    price: "$999",
    oldPrice: "$1,199",
    badge: "Sale",
    badgeClass: "badge-sale",
    icon: "💻",
  },
];

const testimonials = [
  {
    id: 1,
    text: "The craftsmanship is extraordinary. Everything arrived impeccably packaged — it felt like unwrapping a gift from a Parisian boutique.",
    author: "Sarah Mitchell",
    role: "Verified Buyer",
    initials: "SM",
    avatarClass: "avatar-1",
    stars: 5,
  },
  {
    id: 2,
    text: "I've tried many online stores but nothing compares to this. The Lumière Watch is a masterpiece and the support team was a delight.",
    author: "Aisha Khan",
    role: "Premium Member",
    initials: "AK",
    avatarClass: "avatar-2",
    stars: 5,
  },
  {
    id: 3,
    text: "Unbeatable quality at this price point. The attention to detail is evident in every product. Already gifted two pieces to close friends.",
    author: "Fatima Raza",
    role: "Loyal Customer",
    initials: "FR",
    avatarClass: "avatar-3",
    stars: 4,
  },
  {
    id: 4,
    text: "My laptop arrived in flawless condition. The seamless checkout, timely updates, and gorgeous packaging made this an unforgettable experience.",
    author: "Maria Gonzalez",
    role: "Verified Buyer",
    initials: "MG",
    avatarClass: "avatar-4",
    stars: 5,
  },
];

/* ─── STAR ICON ──────────────────────────────────────── */
const StarIcon = ({ filled }) => (
  <svg
    className="star"
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
);

/* ─── CART ICON ──────────────────────────────────────── */
const CartIcon = () => (
  <svg className="cart-svg" viewBox="0 0 24 24">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

/* ─── PRODUCT CARD ───────────────────────────────────── */
const ProductCard = ({ product }) => (
  <div className="product-card">
    {product.badge && (
      <span className={`product-card-badge ${product.badgeClass}`}>
        {product.badge}
      </span>
    )}

    <div className="product-img-wrap">
      <span className="product-img-icon">{product.icon}</span>
      <div className="product-overlay">
        <button className="overlay-btn" title="Wishlist">♡</button>
        <button className="overlay-btn" title="Quick View">⊙</button>
        <button className="overlay-btn" title="Compare">⇄</button>
      </div>
    </div>

    <div className="product-info">
      <p className="product-category">{product.category}</p>
      <h3 className="product-name">{product.name}</h3>
      <div className="product-footer">
        <div className="price-wrap">
          <span className="price-current">{product.price}</span>
          {product.oldPrice && (
            <span className="price-old">{product.oldPrice}</span>
          )}
        </div>
        <button className="btn-add-cart">
          <CartIcon />
          Add
        </button>
      </div>
    </div>
  </div>
);

/* ─── TESTIMONIAL CARD ───────────────────────────────── */
const TestimonialCard = ({ testimonial }) => (
  <div className="testimonial-card">
    <span className="testimonial-quote-icon">"</span>

    <div className="testimonial-stars">
      {[1, 2, 3, 4, 5].map((s) => (
        <StarIcon key={s} filled={s <= testimonial.stars} />
      ))}
    </div>

    <p className="testimonial-text">{testimonial.text}</p>

    <div className="testimonial-divider" />

    <div className="testimonial-author">
      <div className={`author-avatar ${testimonial.avatarClass}`}>
        {testimonial.initials}
      </div>
      <div>
        <p className="author-name">{testimonial.author}</p>
        <p className="author-title">{testimonial.role}</p>
      </div>
    </div>
  </div>
);

/* ─── HOME PAGE ──────────────────────────────────────── */
const HomePage = () => {
  const [current, setCurrent] = useState(0);

  const goTo = useCallback(
    (n) => setCurrent((n + slides.length) % slides.length),
    []
  );

  useEffect(() => {
    const timer = setInterval(() => goTo(current + 1), 5000);
    return () => clearInterval(timer);
  }, [current, goTo]);

  return (
    <main>
      {/* ── HERO SLIDER ── */}
      <section className="hero-slider" aria-label="Featured collections">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`slide ${slide.className} ${i === current ? "active" : ""}`}
            aria-hidden={i !== current}
          >
            <div className="slide-inner">
              {/* Text */}
              <div className="slide-content">
                <div className="slide-eyebrow">
                  <span className="eyebrow-line" />
                  <span className="eyebrow-text">{slide.eyebrow}</span>
                </div>

                <h1 className="slide-title">
                  {slide.titleLine1}{" "}
                  <em>{slide.titleHighlight}</em>
                  <br />
                  <strong>{slide.titleLine2}</strong>
                </h1>

                <p className="slide-desc">{slide.desc}</p>

                <div className="slide-actions">
                  <button className="btn-hero-primary">
                    {slide.btnPrimary}
                    <span className="arrow">→</span>
                  </button>
                  <button className="btn-hero-ghost">{slide.btnGhost}</button>
                </div>
              </div>

              {/* Decorative rings */}
              <div className="slide-deco" aria-hidden="true">
                <div className="deco-ring deco-ring-1" />
                <div className="deco-ring deco-ring-2" />
                <div className="deco-ring deco-ring-3" />
                <div className="deco-center">
                  <span className="deco-icon">{slide.decoIcon}</span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Dot nav */}
        <nav className="slider-nav" aria-label="Slide navigation">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`slider-dot ${i === current ? "active" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </nav>

        {/* Arrow buttons */}
        <div className="slider-arrows">
          <button
            className="slider-arrow-btn"
            onClick={() => goTo(current - 1)}
            aria-label="Previous slide"
          >
            ←
          </button>
          <button
            className="slider-arrow-btn"
            onClick={() => goTo(current + 1)}
            aria-label="Next slide"
          >
            →
          </button>
        </div>

        {/* Slide counter */}
        <div className="slide-counter" aria-hidden="true">
          <span className="counter-current">0{current + 1}</span>
          <div className="counter-line" />
          <span className="counter-total">0{slides.length}</span>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section className="products-section" aria-labelledby="products-heading">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="eyebrow-dash" />
            <span className="section-tag">Featured Products</span>
            <span className="eyebrow-dash" />
          </div>
          <h2 className="section-title" id="products-heading">
            Handpicked <em>For You</em>
          </h2>
          <p className="section-subtitle">
            Each piece selected for its exceptional quality and timeless design.
          </p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section
        className="testimonials-section"
        aria-labelledby="testimonials-heading"
      >
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="eyebrow-dash" />
            <span className="section-tag">Client Stories</span>
            <span className="eyebrow-dash" />
          </div>
          <h2 className="section-title" id="testimonials-heading">
            Words of <em>Distinction</em>
          </h2>
          <p className="section-subtitle">
            Trusted by thousands of discerning customers across the globe.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default HomePage;
