import React from 'react';
import './Testimonials.css'; // Your custom styling
import user1 from '../image/user1.jpg'; // Add your own images
import user2 from '../image/user2.jpg';
import user3 from '../image/user3.jpg';

const testimonials = [
  {
    id: 1,
    name: 'Ananya Sharma',
    feedback: 'The quality of Ralph Lauren products is top-notch. Loved the fast delivery!',
    image: user1,
  },
  {
    id: 2,
    name: 'Rahul Mehta',
    feedback: 'Amazing fit and finish. Highly recommend to fashion lovers!',
    image: user2,
  },
  {
    id: 3,
    name: 'Priya Desai',
    feedback: 'Customer service was very helpful. Will definitely shop again!',
    image: user3,
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <h2 className="section-title">What Our Customers Say</h2>
      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <div key={item.id} className="testimonial-card">
            <img src={item.image} alt={item.name} className="testimonial-img" />
            <p className="testimonial-text">"{item.feedback}"</p>
            <h4 className="testimonial-name">– {item.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
