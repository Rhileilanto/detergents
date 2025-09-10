"use client";

import React from "react";
import aboutImg from "../images/pexels-planka-28846853.jpg"; // Replace with your image

const About = () => {
  return (
    <div className="about-container">
      <h2>About Our Shop</h2>
      <div className="about-content">
        <img src={aboutImg} alt="About us" />
        <p>
          We are dedicated to providing the best detergents to make your home
          cleaner and fresher. Quality and affordability are our top priorities.
        </p>
      </div>
    </div>
  );
};

export default About;
