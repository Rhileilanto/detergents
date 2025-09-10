// src/pages/About.jsx
import React from "react";
import "../Styles/about.css";
import aboutImg from "../images/pexels-planka-28846853.jpg"; // replace with your image

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>About CleanMax Detergents</h1>
        <p>
          Providing premium cleaning solutions for homes and businesses with a
          focus on quality, affordability, and eco-friendliness.
        </p>
      </section>

      <section className="about-content">
        <div className="about-text">
          <h2>Our Mission</h2>
          <p>
            At CleanMax, we believe that a clean home is a happy home. Our
            mission is to deliver safe, effective, and eco-friendly cleaning
            products that make your everyday life easier.
          </p>

          <h2>Why Choose Us?</h2>
          <ul>
            <li>🌿 Eco-friendly packaging and ingredients</li>
            <li>💰 Affordable prices with bulk options</li>
            <li>🚚 Fast delivery and reliable service</li>
            <li>⭐ Trusted by thousands of happy customers</li>
          </ul>
        </div>

        <div className="about-image">
          <img src={aboutImg} alt="About CleanMax" />
        </div>
      </section>
    </div>
  );
};

export default About;
