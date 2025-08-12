// Products.js
import React from 'react';
import './Products.css';
import img1 from '../image/products1.avif';
import img2 from '../image/products2.avif';
import img3 from '../image/products3.avif';

const productData = [
  { id: 1, title: 'Ralph Lauren Polo Shirt', price: '₹7,999', image: img1 },
  { id: 2, title: 'Ralph Lauren Classic Oxford Shirt', price: '₹9,499', image: img2 },
  { id: 3, title: 'Ralph Lauren Slim Fit Jeans', price: '₹11,299', image: img3 },
  { id: 4, title: 'Ralph Lauren Hoodie', price: '₹12,599', image: img1 },
  { id: 5, title: 'Ralph Lauren Jogger Pants', price: '₹8,999', image: img2 },
  { id: 6, title: 'Ralph Lauren Casual Blazer', price: '₹18,499', image: img3 },
];

const Products = () => {
  return (
    <section className="products-section">
      <h2 className="products-title">Ralph Lauren Collection</h2>
      <div className="products-grid">
        {productData.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.title} className="product-image" />
            <div className="card-content">
              <h3 className="card-title">{product.title}</h3>
              <p className="card-price">{product.price}</p>
              <button className="card-button">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
