import React from "react";
import "./Home.css";
import {
  FiShoppingBag,
  FiUser,
  FiSearch,
  FiArrowRight,
  FiStar,
} from "react-icons/fi";

const categories = [
  {
    id: 1,
    title: "Fashion",
    icon: "🧥",
    color: "#FFE7E7",
  },
  {
    id: 2,
    title: "Electronics",
    icon: "🎧",
    color: "#E8F1FF",
  },
  {
    id: 3,
    title: "Beauty",
    icon: "💄",
    color: "#FFF0DA",
  },
  {
    id: 4,
    title: "Lifestyle",
    icon: "⌚",
    color: "#E8FFF5",
  },
];

const products = [
  {
    id: 1,
    name: "Luxury Headphones",
    price: "$149",
    oldPrice: "$199",
    image: "🎧",
    rating: 5,
  },
  {
    id: 2,
    name: "Modern Smart Watch",
    price: "$249",
    oldPrice: "$320",
    image: "⌚",
    rating: 4,
  },
  {
    id: 3,
    name: "Premium Smartphone",
    price: "$899",
    oldPrice: "$999",
    image: "📱",
    rating: 5,
  },
  {
    id: 4,
    name: "Elegant Laptop",
    price: "$1199",
    oldPrice: "$1350",
    image: "💻",
    rating: 5,
  },
];

export default function Home() {
  return (
    <div className="home">

      {/* NAVBAR */}
      <header className="navbar">

        <div className="logo">
          NovaMart
        </div>
{/* 
        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="/">Shop</a>
          <a href="/">Products</a>
          <a href="/">About</a>
          <a href="/">Contact</a>
        </nav> */}

        <div className="nav-right">

          <div className="search-bar">
            <FiSearch />
            <input type="text" placeholder="Search here..." />
          </div>

          <button className="login-btn">
            Login
          </button>

          <button className="signup-btn">
            Register
          </button>

          <div className="icon-btn cart-btn">
            <FiShoppingBag />
            <span>3</span>
          </div>

          <div className="icon-btn">
            <FiUser />
          </div>

        </div>

      </header>

      {/* HERO */}
      <section className="hero-section">

        <div className="hero-content">

          <span className="hero-badge">
            New Trend 2026
          </span>

          <h1>
            Shop Smarter
            <br />
            Live Better
          </h1>

          <p>
            Discover premium quality products with elegant
            design and unbeatable prices for your lifestyle.
          </p>

          <div className="hero-actions">

            <button className="primary-btn">
              Start Shopping
              <FiArrowRight />
            </button>

            <button className="secondary-btn">
              Explore Deals
            </button>

          </div>

          <div className="hero-stats">

            <div>
              <h3>12K+</h3>
              <span>Happy Customers</span>
            </div>

            <div>
              <h3>500+</h3>
              <span>Premium Products</span>
            </div>

            <div>
              <h3>24/7</h3>
              <span>Customer Support</span>
            </div>

          </div>

        </div>

        <div className="hero-image-area">

          <div className="main-card">
            📦
          </div>

          <div className="floating-card top-card">
            🎧
          </div>

          <div className="floating-card bottom-card">
            ⌚
          </div>

        </div>

      </section>

      {/* CATEGORIES */}
      <section className="categories">

        <div className="section-heading">
          <span>Top Categories</span>
          <h2>Browse By Category</h2>
        </div>

        <div className="category-grid">

          {categories.map((item) => (
            <div
              className="category-card"
              key={item.id}
              style={{ background: item.color }}
            >
              <div className="category-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>
            </div>
          ))}

        </div>

      </section>

      {/* PRODUCTS */}
      <section className="products-section">

        <div className="section-heading">
          <span>Best Sellers</span>
          <h2>Featured Products</h2>
        </div>

        <div className="products-grid">

          {products.map((item) => (
            <div className="product-card" key={item.id}>

              <div className="product-image">
                {item.image}
              </div>

              <div className="product-info">

                <div className="rating">

                  {[...Array(item.rating)].map((_, i) => (
                    <FiStar key={i} />
                  ))}

                </div>

                <h3>{item.name}</h3>

                <div className="price-box">

                  <span className="new-price">
                    {item.price}
                  </span>

                  <span className="old-price">
                    {item.oldPrice}
                  </span>

                </div>

                <button className="add-btn">
                  Add To Cart
                </button>

              </div>

            </div>
          ))}

        </div>

      </section>

    </div>
  );
}