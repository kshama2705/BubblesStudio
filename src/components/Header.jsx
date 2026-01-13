
import React, { useState, useEffect } from 'react';
import logo from '../assets/logo.png';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-border-top"></div>
      <div className="container header-container">
        <div className="logo-container">
          <img src={logo} alt="The Bubble Studio" className="logo" />
        </div>

        <nav className="desktop-nav">
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="header-actions">
          <button className="icon-btn" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </button>
          <button className="icon-btn" aria-label="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
          </button>
        </div>
      </div>
      <div className="header-border-bottom"></div>

      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.3s ease;
          padding: 1rem 0;
          background: transparent;
        }
        
        .header.scrolled {
          background: linear-gradient(135deg, rgba(255, 248, 231, 0.98) 0%, rgba(245, 239, 230, 0.95) 100%);
          backdrop-filter: blur(12px);
          box-shadow: var(--shadow-warm);
          padding: 0.5rem 0;
          border-bottom: 2px solid var(--color-primary);
        }

        .header-border-top,
        .header-border-bottom {
          height: 3px;
          background: repeating-linear-gradient(
            90deg,
            var(--color-primary) 0px,
            var(--color-primary) 8px,
            transparent 8px,
            transparent 16px
          );
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .header.scrolled .header-border-top,
        .header.scrolled .header-border-bottom {
          opacity: 0.4;
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo {
          height: 65px;
          width: auto;
          transition: height 0.3s ease;
          filter: drop-shadow(2px 2px 4px rgba(196, 145, 91, 0.3));
        }
        
        .header.scrolled .logo {
          height: 52px;
        }

        .desktop-nav {
          display: flex;
          gap: 2.5rem;
        }

        .desktop-nav a {
          font-family: var(--font-accent);
          font-size: 1rem;
          font-weight: 600;
          color: var(--color-primary-dark);
          position: relative;
          letter-spacing: 0.5px;
          transition: color 0.3s ease;
        }

        .desktop-nav a::after {
          content: '';
          position: absolute;
          bottom: -6px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--color-primary), var(--color-secondary));
          transition: width 0.3s ease;
        }

        .desktop-nav a:hover {
          color: var(--color-secondary);
        }

        .desktop-nav a:hover::after {
          width: 100%;
        }

        .header-actions {
          display: flex;
          gap: 1rem;
        }

        .icon-btn {
          background: none;
          border: 2px solid transparent;
          padding: 0.6rem;
          color: var(--color-primary-dark);
          cursor: pointer;
          border-radius: 50%;
          transition: all 0.3s ease;
        }
        
        .icon-btn:hover {
          color: var(--color-secondary);
          border-color: var(--color-secondary);
          background: rgba(232, 119, 34, 0.1);
          transform: scale(1.1);
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
