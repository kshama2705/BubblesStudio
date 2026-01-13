
import React from 'react';

const Marquee = ({ text }) => {
  return (
    <div className="marquee-wrapper">
      <div className="marquee-decoration">☙</div>
      <div className="marquee">
        <div className="marquee-content">
          {Array(4).fill(text).map((item, index) => (
            <span key={index} className="marquee-item">{item}</span>
          ))}
        </div>
      </div>
      <div className="marquee-decoration right">❧</div>

      <style>{`
        .marquee-wrapper {
          background: linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 50%, var(--color-primary-dark) 100%);
          padding: 1.5rem 0;
          overflow: hidden;
          position: relative;
          border-top: 3px solid var(--color-secondary);
          border-bottom: 3px solid var(--color-secondary);
          box-shadow: inset 0 4px 8px rgba(0, 0, 0, 0.1), inset 0 -4px 8px rgba(0, 0, 0, 0.1);
        }

        .marquee-decoration {
          position: absolute;
          top: 50%;
          left: 2rem;
          transform: translateY(-50%);
          font-size: 2rem;
          color: var(--color-secondary);
          z-index: 2;
          opacity: 0.8;
          animation: float 3s ease-in-out infinite;
        }

        .marquee-decoration.right {
          left: auto;
          right: 2rem;
          animation-delay: -1.5s;
        }

        .marquee {
          overflow: hidden;
          white-space: nowrap;
        }

        .marquee-content {
          display: inline-flex;
          animation: scroll 30s linear infinite;
        }

        .marquee-item {
          display: inline-block;
          padding: 0 3rem;
          font-family: var(--font-accent);
          font-weight: 600;
          font-size: 1rem;
          color: var(--color-bg);
          letter-spacing: 2px;
          text-transform: uppercase;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
        }

        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
};

export default Marquee;
