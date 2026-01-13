
import React from 'react';

const AboutSection = () => {
  return (
    <section className="section about-section mandala-bg" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <div className="traditional-symbol">☸</div>
            <h2 className="section-title">The Ancient Path to Wellness</h2>
            <div className="section-divider" style={{ margin: '1.5rem 0' }}></div>
            <p className="about-text">
              <span className="drop-cap">A</span>t The Bubble Studio, we honor the timeless wisdom of Ayurveda. Our formulations are rooted in 5,000 years of healing tradition, using only the finest botanical ingredients blessed by nature.
            </p>
            <p className="about-text">
              Each product is a sacred blend, carefully crafted to restore balance and harmony to your body, mind, and spirit. We believe in the power of nature's pharmacy, where every herb tells a story of healing.
            </p>
            <blockquote className="ayurveda-quote">
              <div className="quote-flourish">❦</div>
              "When diet is wrong, medicine is of no use.<br />When diet is correct, medicine is of no need."
              <footer>— Ancient Ayurvedic Wisdom</footer>
            </blockquote>
            <div className="features">
              <div className="feature-item">
                <span className="feature-icon">🌿</span>
                <span className="feature-text">100% Botanical</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">✨</span>
                <span className="feature-text">Handcrafted</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🕉️</span>
                <span className="feature-text">Ayurvedic</span>
              </div>
            </div>
          </div>
          <div className="about-image-card">
            <div className="botanical-frame">
              <svg className="botanical-illustration" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
                <path d="M 100 10 Q 80 80, 100 150 Q 120 80, 100 10" fill="var(--color-accent)" opacity="0.3" />
                <path d="M 100 150 Q 70 200, 100 250" stroke="var(--color-primary-dark)" strokeWidth="2" fill="none" />
                <circle cx="75" cy="180" r="15" fill="var(--color-secondary)" opacity="0.4" />
                <circle cx="125" cy="200" r="12" fill="var(--color-secondary)" opacity="0.4" />
                <circle cx="90" cy="220" r="10" fill="var(--color-secondary)" opacity="0.4" />
                <text x="100" y="280" textAnchor="middle" fill="var(--color-primary-dark)" fontSize="12" fontFamily="var(--font-accent)">Sacred Botanicals</text>
              </svg>
            </div>
            <div className="decorative-corner tl">☙</div>
            <div className="decorative-corner tr">❧</div>
            <div className="decorative-corner bl">❧</div>
            <div className="decorative-corner br">☙</div>
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          background: linear-gradient(135deg, var(--color-bg) 0%, var(--color-bg-darker) 100%);
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4rem;
          align-items: center;
        }

        .traditional-symbol {
          font-size: 3rem;
          color: var(--color-secondary);
          margin-bottom: 1rem;
          animation: float 4s ease-in-out infinite;
        }

        .drop-cap {
          font-size: 3.5rem;
          font-family: var(--font-heading);
          font-weight: 700;
          color: var(--color-primary);
          float: left;
          line-height: 0.8;
          margin-right: 0.1rem;
          margin-top: 0.2rem;
        }

        .about-text {
          margin-bottom: 1.5rem;
          font-size: 1.1rem;
          color: var(--color-text);
          line-height: 1.8;
        }

        .ayurveda-quote {
          background: linear-gradient(135deg, rgba(196, 145, 91, 0.15) 0%, rgba(232, 119, 34, 0.1) 100%);
          border-left: 4px solid var(--color-secondary);
          padding: 1.5rem 2rem;
          margin: 2rem 0;
          font-style: italic;
          color: var(--color-primary-dark);
          border-radius: var(--radius-sm);
          position: relative;
          font-size: 1.05rem;
          line-height: 1.8;
        }

        .quote-flourish {
          position: absolute;
          top: -15px;
          left: 20px;
          font-size: 2rem;
          color: var(--color-secondary);
        }

        .ayurveda-quote footer {
          margin-top: 1rem;
          font-size: 0.9rem;
          color: var(--color-text-light);
          text-align: right;
          font-style: normal;
        }

        .features {
          display: flex;
          gap: 2.5rem;
          margin-top: 2.5rem;
        }

        .feature-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          font-weight: 600;
          color: var(--color-primary-dark);
        }

        .feature-icon {
          font-size: 2.5rem;
          margin-bottom: 0.8rem;
          animation: float 3s ease-in-out infinite;
        }

        .feature-item:nth-child(2) .feature-icon {
          animation-delay: -1s;
        }

        .feature-item:nth-child(3) .feature-icon {
          animation-delay: -2s;
        }

        .feature-text {
          font-family: var(--font-accent);
          letter-spacing: 0.5px;
        }
        
        .about-image-card {
           min-height: 450px;
           background: linear-gradient(135deg, rgba(255, 248, 231, 0.9) 0%, rgba(245, 239, 230, 0.8) 100%);
           border-radius: var(--radius-md);
           position: relative;
           overflow: hidden;
           border: 3px solid var(--color-primary);
           box-shadow: var(--shadow-warm);
           display: flex;
           align-items: center;
           justify-content: center;
        }

        .botanical-frame {
          padding: 2rem;
        }

        .botanical-illustration {
          width: 100%;
          max-width: 200px;
          height: auto;
        }

        .decorative-corner {
          position: absolute;
          font-size: 2rem;
          color: var(--color-secondary);
          opacity: 0.5;
        }

        .decorative-corner.tl { top: 15px; left: 15px; }
        .decorative-corner.tr { top: 15px; right: 15px; }
        .decorative-corner.bl { bottom: 15px; left: 15px; }
        .decorative-corner.br { bottom: 15px; right: 15px; }

        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .about-image-card {
            min-height: 300px;
          }
          .features {
            gap: 1.5rem;
          }
          .drop-cap {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;
