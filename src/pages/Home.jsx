// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../Styles/home.css";

// Local images (replace with your own)
import banner from "../images/pexels-ellie-burgin-1661546-3177257.jpg";
import detergent1 from "../images/pexels-shvetsa-5217900.jpg";
import detergent2 from "../images/pexels-tara-winstead-6690177.jpg";
import detergent3 from "../images/pexels-shvetsa-5217779.jpg";

const Home = () => {
  return (
    <div className="home-container">
      {/* ✅ Hero Section (unchanged) */}
      <div className="hero-section">
        <img src={banner} alt="Detergents Banner" className="hero-image" />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h2>Say hello to a cleaner, fresher home 🧼</h2>
          <p>Quality detergents and cleaning products at affordable prices.</p>
          <Link to="/products" className="shop-now-btn">
            Shop Now
          </Link>
        </div>
      </div>

      {/* Featured Products */}
      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="product-grid">
          <div className="product-card">
            <img src={detergent1} alt="Detergent A" />
            <h3>Detergent A</h3>
            <p>$10</p>
            <Link to="/products" className="see-details-btn">
              See Details
            </Link>
          </div>
          <div className="product-card">
            <img src={detergent2} alt="Detergent B" />
            <h3>Detergent B</h3>
            <p>$12</p>
            <Link to="/products" className="see-details-btn">
              See Details
            </Link>
          </div>
          <div className="product-card">
            <img src={detergent3} alt="Detergent C" />
            <h3>Detergent C</h3>
            <p>$8</p>
            <Link to="/products" className="see-details-btn">
              See Details
            </Link>
          </div>
        </div>
        <Link to="/products" className="shop-now-btn view-all-btn">
          View All Products
        </Link>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <h2>Why Choose Us?</h2>
        <div className="benefits">
          <div className="benefit">
            <h3>🌿 Eco-Friendly</h3>
            <p>Safe for you and the environment.</p>
          </div>
          <div className="benefit">
            <h3>💰 Affordable</h3>
            <p>High quality at prices you’ll love.</p>
          </div>
          <div className="benefit">
            <h3>🚚 Fast Delivery</h3>
            <p>Get your products quickly and conveniently.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-list">
          <div className="testimonial">
            <p>"Best detergents I’ve used! My clothes smell amazing."</p>
            <span>- Mary K.</span>
          </div>
          <div className="testimonial">
            <p>"Affordable and very effective. Highly recommend."</p>
            <span>- James W.</span>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>Ready to shop?</h2>
        <Link to="/products" className="shop-now-btn">
          Browse Products
        </Link>
      </section>
    </div>
  );
};

export default Home;
