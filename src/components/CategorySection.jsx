
import React from 'react';

const categories = [
  { name: 'Baby Care', icon: '👶', color: '#FFF4E6' },
  { name: 'Facial Care', icon: '🌸', color: '#FFF0F5' },
  { name: 'Body Care', icon: '🌿', color: '#F0F8F0' },
  { name: 'Hair Care', icon: '💆', color: '#FFF8DC' },
  { name: 'Lip Care', icon: '💋', color: '#FFE8E8' },
  { name: 'Foot Care', icon: '🦶', color: '#F5F0FF' },
];

const CategorySection = () => {
  return (
    <section className="section mandala-bg">
      <div className="container">
        <h2 className="section-title center">Ayurvedic Wellness Collections</h2>
        <div className="section-divider"></div>
        <p className="section-intro">Explore our range of traditional formulations</p>
        <div className="categories-grid">
          {categories.map((cat, index) => (
            <div key={index} className="category-item">
              <div className="category-mandala" style={{ backgroundColor: cat.color }}>
                <div className="mandala-inner">
                  <span className="category-icon">{cat.icon}</span>
                </div>
                <svg className="mandala-pattern" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                  <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                  <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
                  <path d="M 50 5 L 50 95 M 5 50 L 95 50 M 15 15 L 85 85 M 85 15 L 15 85" stroke="currentColor" strokeWidth="0.3" opacity="0.2" />
                </svg>
              </div>
              <span className="category-name">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .categories-grid {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 2.5rem;
          margin-top: 3rem;
        }

        .section-title {
          font-size: 2.8rem;
          margin-bottom: 1rem;
          font-weight: 700;
        }

        .section-intro {
          text-align: center;
          color: var(--color-text-light);
          font-style: italic;
          margin-bottom: 2rem;
          font-size: 1.1rem;
        }

        .category-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        .category-item:hover {
          transform: translateY(-8px);
        }

        .category-mandala {
          position: relative;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.2rem;
          box-shadow: var(--shadow-warm);
          transition: all 0.3s ease;
          border: 3px solid var(--color-primary);
          background-clip: padding-box;
        }

        .category-item:hover .category-mandala {
          box-shadow: 0 12px 24px rgba(196, 145, 91, 0.35);
          border-color: var(--color-secondary);
          transform: rotate(5deg);
        }

        .mandala-inner {
          position: relative;
          z-index: 2;
        }

        .mandala-pattern {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          color: var(--color-primary-dark);
          z-index: 1;
        }

        .category-icon {
          font-size: 2.5rem;
          display: block;
        }

        .category-name {
          font-weight: 600;
          color: var(--color-primary-dark);
          font-size: 1rem;
          font-family: var(--font-accent);
          letter-spacing: 0.5px;
        }
        
        .center {
          text-align: center;
        }

        @media (max-width: 768px) {
          .categories-grid {
            gap: 2rem;
          }
          .category-mandala {
            width: 100px;
            height: 100px;
          }
          .category-icon {
            font-size: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default CategorySection;
