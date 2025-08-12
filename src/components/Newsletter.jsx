import React from 'react';
import './Newsletter.css'; // 👈 Link to the CSS file

const Newsletter = () => {
  return (
    <section className="newsletter">
      <div className="newsletter-container">
        <h2>Subscribe to Our Newsletter</h2>
        <p>
          Get the latest updates on new arrivals, exclusive offers, and more.
        </p>

        <form className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email"
            className="newsletter-input"
          />
          <button type="submit" className="newsletter-button">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
