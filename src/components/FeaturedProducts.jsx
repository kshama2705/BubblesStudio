
import React from 'react';
import babyOil from '../assets/baby-oil.png';
import lipBalm from '../assets/lip-balm.png';
import footCream from '../assets/foot-cream.png';
import faceOil from '../assets/face-oil.png';

const products = [
  {
    id: 1,
    name: "Miracle Face Oil",
    price: "₹850",
    image: faceOil,
    category: "Face Care",
    description: "Sacred blend of 21 herbs"
  },
  {
    id: 2,
    name: "Baby Massage Oil",
    price: "₹300",
    origPrice: "₹350",
    image: babyOil,
    category: "Baby Care",
    description: "Traditional Ayurvedic nurturing"
  },
  {
    id: 3,
    name: "Strawberry Lip Balm",
    price: "₹100",
    origPrice: "₹110",
    image: lipBalm,
    category: "Lip Care",
    description: "Nature's moisture lock"
  },
  {
    id: 4,
    name: "Peppermint Foot Cream",
    price: "₹300",
    image: footCream,
    category: "Foot Care",
    description: "Cooling herbal therapy"
  }
];

const ProductCard = ({ product }) => (
  <div className="product-card">
    <div className="card-corner-flourish top-left">☙</div>
    <div className="card-corner-flourish top-right">❧</div>
    <div className="product-image-container">
      <img src={product.image} alt={product.name} className="product-image" />
      <button className="add-to-cart-btn">Add to Cart</button>
    </div>
    <div className="product-info">
      <span className="product-category">{product.category}</span>
      <h3 className="product-name">{product.name}</h3>
      <p className="product-description">{product.description}</p>
      <div className="product-price">
        <span className="current-price">{product.price}</span>
        {product.origPrice && <span className="original-price">{product.origPrice}</span>}
      </div>
    </div>
    <style>{`
      .product-card {
        cursor: pointer;
        transition: all 0.3s ease;
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 248, 231, 0.8) 100%);
        padding: 1.5rem;
        border-radius: var(--radius-md);
        border: 2px solid var(--color-primary);
        position: relative;
        box-shadow: var(--shadow-sm);
      }
      
      .product-card:hover {
        transform: translateY(-8px);
        background: linear-gradient(135deg, rgba(255, 255, 255, 1) 0%, rgba(255, 248, 231, 0.95) 100%);
        box-shadow: var(--shadow-warm);
        border-color: var(--color-secondary);
      }

      .card-corner-flourish {
        position: absolute;
        font-size: 1.2rem;
        color: var(--color-secondary);
        opacity: 0.4;
        transition: opacity 0.3s ease;
        z-index: 1;
      }

      .card-corner-flourish.top-left {
        top: 10px;
        left: 10px;
      }

      .card-corner-flourish.top-right {
        top: 10px;
        right: 10px;
      }

      .product-card:hover .card-corner-flourish {
        opacity: 0.8;
      }

      .product-image-container {
        position: relative;
        background: linear-gradient(135deg, #FFF8E7 0%, #F5EFE6 100%);
        border-radius: var(--radius-md);
        overflow: hidden;
        aspect-ratio: 1;
        margin-bottom: 1.2rem;
        border: 2px solid var(--color-border);
      }

      .product-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }

      .product-card:hover .product-image {
        transform: scale(1.08);
      }

      .add-to-cart-btn {
        position: absolute;
        bottom: 1.2rem;
        left: 50%;
        transform: translateX(-50%) translateY(20px);
        background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
        color: var(--color-white);
        border: none;
        padding: 0.6rem 1.8rem;
        border-radius: var(--radius-full);
        font-weight: 600;
        opacity: 0;
        transition: all 0.3s ease;
        box-shadow: var(--shadow-warm);
        font-family: var(--font-accent);
        letter-spacing: 0.5px;
      }

      .product-card:hover .add-to-cart-btn {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }

      .product-category {
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        color: var(--color-secondary);
        display: block;
        margin-bottom: 0.4rem;
        font-weight: 600;
      }

      .product-name {
        font-family: var(--font-heading);
        font-size: 1.3rem;
        margin-bottom: 0.5rem;
        color: var(--color-primary-dark);
        font-weight: 700;
      }

      .product-description {
        font-size: 0.9rem;
        color: var(--color-text-light);
        font-style: italic;
        margin-bottom: 0.8rem;
      }

      .current-price {
        font-weight: 700;
        color: var(--color-primary-dark);
        margin-right: 0.5rem;
        font-size: 1.2rem;
      }

      .original-price {
        text-decoration: line-through;
        color: #999;
        font-size: 0.95rem;
      }
    `}</style>
  </div>
);

const FeaturedProducts = () => {
  return (
    <section className="section mandala-bg" id="shop">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Sacred Formulations</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">Time-honored recipes passed through generations</p>
        </div>

        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="view-all-container">
          <button className="btn btn-outline">View All Products</button>
        </div>
      </div>

      <style>{`
        .section-header {
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .section-title {
          font-size: 3rem;
          margin-bottom: 1rem;
          color: var(--color-primary-dark);
          font-weight: 700;
        }

        .section-subtitle {
          color: var(--color-text-light);
          font-size: 1.15rem;
          font-style: italic;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 2.5rem;
          margin-bottom: 3.5rem;
        }

        .view-all-container {
          text-align: center;
        }

        @media (max-width: 768px) {
          .products-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default FeaturedProducts;
