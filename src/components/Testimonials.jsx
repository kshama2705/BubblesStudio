
import React from 'react';

const testimonials = [
  {
    id: 1,
    name: "Priya S.",
    text: "The Miracle Face Oil has transformed my skin with its sacred blend of herbs. A truly divine experience!",
    location: "Mumbai"
  },
  {
    id: 2,
    name: "Rahul M.",
    text: "Traditional Ayurvedic wisdom in every drop. My baby's skin has never been softer or healthier.",
    location: "Bangalore"
  },
  {
    id: 3,
    name: "Anita D.",
    text: "The cooling therapy of the foot cream is like a blessing after long days. Ancient remedies that actually work!",
    location: "Delhi"
  }
];

const Testimonials = () => {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <h2 className="section-title center">Voices of Wellness</h2>
        <div className="section-divider"></div>
        <p className="section-intro">Stories from our healing community</p>
        <div className="testimonials-grid">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="testimonial-scroll">
              <div className="scroll-top">◆</div>
              <div className="scroll-content">
                <div className="quote-mark">"</div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-author">
                  <div className="author-divider"></div>
                  <span className="author-name">{testimonial.name}</span>
                  <span className="author-location">{testimonial.location}</span>
                </div>
              </div>
              <div className="scroll-bottom">◆</div>
              <div className="scroll-shadow"></div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .testimonials-section {
          background: linear-gradient(135deg, var(--color-bg-darker) 0%, var(--color-bg) 100%);
          position: relative;
        }

        .section-intro {
          text-align: center;
          color: var(--color-text-light);
          font-style: italic;
          margin-bottom: 2.5rem;
          font-size: 1.1rem;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2.5rem;
          margin-top: 3rem;
        }

        .testimonial-scroll {
          position: relative;
          background: linear-gradient(to bottom, #FFF8E7 0%, #FEFDFB 50%, #FFF8E7 100%);
          border: 2px solid var(--color-primary);
          border-radius: var(--radius-sm);
          padding: 2rem 1.8rem;
          box-shadow: var(--shadow-warm);
          transition: all 0.3s ease;
        }

        .testimonial-scroll::before,
        .testimonial-scroll::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          height: 4px;
          background: repeating-linear-gradient(
            90deg,
            var(--color-primary) 0px,
            var(--color-primary) 8px,
            transparent 8px,
            transparent 16px
          );
        }

        .testimonial-scroll::before {
          top: 0;
        }

        .testimonial-scroll::after {
          bottom: 0;
        }

        .testimonial-scroll:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(196, 145, 91, 0.3);
          border-color: var(--color-secondary);
        }

        .scroll-top,
        .scroll-bottom {
          text-align: center;
          color: var(--color-secondary);
          font-size: 1rem;
          margin: -0.5rem 0;
        }

        .scroll-content {
          position: relative;
          padding: 1rem 0;
        }

        .quote-mark {
          position: absolute;
          top: -10px;
          left: -10px;
          font-size: 4rem;
          color: var(--color-primary);
          opacity: 0.2;
          font-family: var(--font-heading);
          line-height: 1;
        }

        .testimonial-text {
          font-family: var(--font-body);
          font-size: 1.05rem;
          font-style: italic;
          color: var(--color-text);
          margin-bottom: 1.5rem;
          line-height: 1.7;
          position: relative;
          z-index: 1;
        }

        .author-divider {
          width: 60px;
          height: 2px;
          background: linear-gradient(90deg, var(--color-primary), var(--color-secondary));
          margin: 1rem 0 0.8rem;
        }

        .testimonial-author {
          display: flex;
          flex-direction: column;
        }

        .author-name {
          font-weight: 700;
          color: var(--color-primary-dark);
          font-family: var(--font-accent);
          font-size: 1.05rem;
        }

        .author-location {
          font-size: 0.9rem;
          color: var(--color-text-light);
          font-style: italic;
        }

        .scroll-shadow {
          position: absolute;
          bottom: -8px;
          left: 5%;
          right: 5%;
          height: 8px;
          background: radial-gradient(ellipse, rgba(139, 105, 20, 0.2) 0%, transparent 70%);
          border-radius: 50%;
        }
        
        .center {
            text-align: center;
        }

        @media (max-width: 768px) {
          .testimonials-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
