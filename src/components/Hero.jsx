
import React from 'react';
import heroBg from '../assets/hero-bg.png';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content container">
        <div className="traditional-flourish">✦</div>
        <span className="hero-subtitle fade-in">Ancient Wisdom. Modern Wellness.</span>
        <h1 className="hero-title fade-in" style={{ animationDelay: '0.2s' }}>
          Rooted in Ayurveda,<br />Crafted with Love.
        </h1>
        <p className="hero-text fade-in" style={{ animationDelay: '0.4s' }}>
          Time-honored formulations using nature's finest botanicals and healing herbs. Experience the sacred balance of mind, body, and spirit.
        </p>
        <button className="btn btn-primary fade-in" style={{ animationDelay: '0.6s' }}>
          Explore Our Collection
        </button>
        <div className="hero-decorative-border"></div>
      </div>

      <div className="hero-overlay"></div>

      <style>{`
        .hero {
          position: relative;
          height: 90vh;
          min-height: 600px;
          display: flex;
          align-items: center;
          background-image: url(${heroBg});
          background-size: cover;
          background-position: center;
          overflow: hidden;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            135deg, 
            rgba(255, 248, 231, 0.92) 0%, 
            rgba(196, 145, 91, 0.3) 30%,
            rgba(232, 119, 34, 0.2) 60%,
            transparent 100%
          );
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 650px;
          margin-left: max(2rem, calc((100vw - 1280px) / 2));
        }

        .traditional-flourish {
          font-size: 2rem;
          color: var(--color-secondary);
          margin-bottom: 0.5rem;
          animation: float 3s ease-in-out infinite;
        }

        .hero-subtitle {
          display: block;
          text-transform: uppercase;
          letter-spacing: 3px;
          font-size: 0.85rem;
          color: var(--color-secondary);
          margin-bottom: 1.2rem;
          font-weight: 600;
          font-family: var(--font-accent);
        }

        .hero-title {
          font-size: 4rem;
          margin-bottom: 1.8rem;
          color: var(--color-primary-dark);
          line-height: 1.2;
          font-weight: 700;
          text-shadow: 2px 2px 4px rgba(196, 145, 91, 0.1);
        }

        .hero-text {
          font-size: 1.2rem;
          margin-bottom: 2.5rem;
          color: var(--color-text);
          max-width: 500px;
          line-height: 1.8;
          font-style: italic;
        }

        .hero-decorative-border {
          position: absolute;
          bottom: -20px;
          left: 0;
          width: 200px;
          height: 4px;
          background: linear-gradient(
            90deg, 
            var(--color-primary) 0%, 
            var(--color-secondary) 50%, 
            var(--color-primary) 100%
          );
          box-shadow: 0 2px 8px rgba(232, 119, 34, 0.3);
        }

        .hero-decorative-border::before,
        .hero-decorative-border::after {
          content: '◆';
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          color: var(--color-secondary);
          font-size: 1rem;
        }

        .hero-decorative-border::before {
          left: -25px;
        }

        .hero-decorative-border::after {
          right: -25px;
        }
        
        @media (max-width: 768px) {
          .hero {
            justify-content: center;
            text-align: center;
          }
          .hero-overlay {
            background: rgba(255, 248, 231, 0.93);
          }
          .hero-content {
            margin: 0 1rem;
          }
          .hero-title {
            font-size: 2.8rem;
          }
          .hero-text {
            font-size: 1.05rem;
          }
          .traditional-flourish {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
