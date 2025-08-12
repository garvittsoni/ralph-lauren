import React from 'react';
import './AboutUs.css';
import brandImg from '../image/brand_04.png'; // Use your own image

const AboutUs = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            Ralph Lauren began with a dream — to bring timeless fashion and class to people across the globe. 
            From humble beginnings, we’ve grown into a globally recognized lifestyle brand known for luxury, comfort, and authenticity.
          </p>
          <p>
            Every piece we design is a reflection of elegance and craftsmanship. Whether it’s a crisp polo shirt or a finely stitched blazer, our goal is to help you express yourself with style.
          </p>
        </div>
        <div className="about-image">
          <img src={brandImg} alt="Our Brand" />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
