// src/pages/Contact.jsx
import React from "react";
import "../Styles/contact.css";

const Contact = () => {
  return (
    <div className="contact-page">
      <section className="contact-hero">
        <h1>Get in Touch</h1>
        <p>
          We’d love to hear from you! Reach out with questions, feedback, or
          business inquiries.
        </p>
      </section>

      <section className="contact-content">
        <div className="contact-info">
          <h2>Contact Information</h2>
          <p>📍 123 Clean Street, Fresh City, FC 12345</p>
          <p>📧 info@cleanmax.com</p>
          <p>📞 +1 (555) 123-4567</p>
        </div>

        <div className="contact-form">
          <h2>Send Us a Message</h2>
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
