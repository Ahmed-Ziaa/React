import React from "react";
import "./About.css";
import { FiUsers, FiTarget, FiAward, FiTruck } from "react-icons/fi";

export default function About() {
  const features = [
    {
      icon: <FiTarget />,
      title: "Our Mission",
      text: "To make online shopping simple, affordable, and enjoyable for everyone.",
    },
    {
      icon: <FiAward />,
      title: "Premium Quality",
      text: "We carefully select products that meet high quality standards.",
    },
    {
      icon: <FiTruck />,
      title: "Fast Delivery",
      text: "Quick and reliable shipping to ensure a smooth shopping experience.",
    },
    {
      icon: <FiUsers />,
      title: "Customer First",
      text: "Our customers are at the heart of everything we do.",
    },
  ];

  return (
    <div className="about-page">
      <section className="about-hero">
        <span className="about-badge">About Bigi Store</span>

        <h1>
          Your Trusted
          <br />
          Shopping Partner
        </h1>

        <p>
          Bigi Store is a modern e-commerce platform built to deliver
          premium products, exceptional customer service, and a seamless
          shopping experience for everyone.
        </p>
      </section>

      <section className="about-story">
        <div className="story-content">
          <h2>Who We Are</h2>

          <p>
            Founded with a vision to transform online shopping, Bigi Store
            combines modern technology with customer-focused experiences.
            From fashion and electronics to beauty and lifestyle products,
            we offer a curated selection designed for your everyday needs.
          </p>

          <p>
            Our goal is to provide quality products at competitive prices
            while ensuring a smooth and enjoyable shopping journey.
          </p>
        </div>

        <div className="story-card">
          <span>🛍️</span>
        </div>
      </section>

      <section className="about-features">
        <div className="section-heading">
          <span>Why Choose Us</span>
          <h2>What Makes Bigi Store Different</h2>
        </div>

        <div className="features-grid">
          {features.map((item, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{item.icon}</div>

              <h3>{item.title}</h3>

              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}