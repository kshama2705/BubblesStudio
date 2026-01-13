
import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-pattern-overlay"></div>
      <div className="container">
        <div className="footer-border-top"></div>
        <div className="footer-grid">
          <div className="footer-brand">
            <h3 className="footer-logo">The Bubble Studio</h3>
            <p className="footer-tagline">Where Ancient Wisdom Meets Modern Wellness</p>
            <div className="footer-flourish">❦</div>
          </div>

          <div className="footer-links">
            <h4>Our Collections</h4>
            <ul>
              <li><a href="#">Baby Care</a></li>
              <li><a href="#">Face Care</a></li>
              <li><a href="#">Body Care</a></li>
              <li><a href="#">Hair Care</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Shipping & Delivery</a></li>
              <li><a href="#">Returns Policy</a></li>
              <li><a href="#">Track Order</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Visit Our Sanctuary</h4>
            <p>Brindavan Shop, Fairlands<br />Salem, Tamil Nadu, 636004</p>
            <p className="phone">📞 +91 9443247251</p>
            <div className="social-icons">
              <span className="social-icon">✦</span>
              <span className="social-icon">✦</span>
              <span className="social-icon">✦</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <p>© {new Date().getFullYear()} The Bubble Studio. Crafted with love and Ayurvedic wisdom.</p>
          <p className="footer-blessing">May nature's healing embrace you 🕉️</p>
        </div>
      </div>

      <style>{`
        .footer {
          background: linear-gradient(135deg, #6B4423 0%, var(--color-primary-dark) 50%, #6B4423 100%);
          color: var(--color-bg);
          padding: 4.5rem 0 2rem;
          margin-top: auto;
          position: relative;
          overflow: hidden;
        }

        .footer-pattern-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          opacity: 0.08;
          background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='20' fill='none' stroke='%23E87722' stroke-width='0.5'/%3E%3Cpath d='M 30 10 L 30 50 M 10 30 L 50 30' stroke='%23E87722' stroke-width='0.3'/%3E%3C/svg%3E");
          background-size: 60px 60px;
          pointer-events: none;
        }

        .footer-border-top {
          height: 4px;
          background: repeating-linear-gradient(
            90deg,
            var(--color-secondary) 0px,
            var(--color-secondary) 12px,
            transparent 12px,
            transparent 24px
          );
          margin-bottom: 3rem;
          opacity: 0.6;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 3.5rem;
          margin-bottom: 3.5rem;
          position: relative;
          z-index: 1;
        }

        .footer-logo {
          font-family: var(--font-heading);
          font-size: 1.8rem;
          margin-bottom: 1rem;
          color: var(--color-secondary);
          font-weight: 700;
        }

        .footer-tagline {
          color: rgba(255, 248, 231, 0.8);
          font-style: italic;
          margin-bottom: 1rem;
          font-size: 0.95rem;
        }

        .footer-flourish {
          font-size: 2rem;
          color: var(--color-secondary);
          margin-top: 1rem;
          animation: float 4s ease-in-out infinite;
        }

        .footer-links h4, .footer-contact h4 {
          font-family: var(--font-heading);
          margin-bottom: 1.5rem;
          font-size: 1.3rem;
          color: var(--color-secondary);
          font-weight: 600;
        }

        .footer-links ul {
          list-style: none;
        }

        .footer-links li {
          margin-bottom: 0.9rem;
        }

        .footer-links a {
          color: rgba(255, 248, 231, 0.85);
          transition: all 0.3s;
          font-family: var(--font-body);
          position: relative;
          padding-left: 15px;
        }

        .footer-links a::before {
          content: '◆';
          position: absolute;
          left: 0;
          color: var(--color-secondary);
          font-size: 0.7rem;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .footer-links a:hover {
          color: var(--color-secondary);
          padding-left: 20px;
        }

        .footer-links a:hover::before {
          opacity: 1;
        }
        
        .footer-contact p {
          color: rgba(255, 248, 231, 0.85);
          line-height: 1.8;
          margin-bottom: 0.7rem;
        }

        .phone {
          font-weight: 600;
          color: var(--color-secondary);
          margin-top: 1rem;
        }

        .social-icons {
          display: flex;
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .social-icon {
          color: var(--color-secondary);
          font-size: 1.5rem;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        .social-icon:hover {
          transform: scale(1.3) rotate(90deg);
        }

        .footer-divider {
          height: 2px;
          background: linear-gradient(
            90deg, 
            transparent 0%, 
            var(--color-secondary) 50%, 
            transparent 100%
          );
          margin-bottom: 2rem;
        }

        .footer-bottom {
          border-top: 1px solid rgba(232, 119, 34, 0.3);
          padding-top: 2rem;
          text-align: center;
          color: rgba(255, 248, 231, 0.7);
          font-size: 0.95rem;
          position: relative;
          z-index: 1;
        }

        .footer-bottom p {
          margin-bottom: 0.5rem;
        }

        .footer-blessing {
          font-style: italic;
          color: var(--color-secondary);
          margin-top: 1rem;
          font-family: var(--font-accent);
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
