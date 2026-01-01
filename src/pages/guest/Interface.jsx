import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./Interface.css";

const Interface = () => {
  useEffect(() => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar" id="mainpage">
        <div className="logoname">
          <img src="/Images/logo.png" alt="HomeBuddy logo" />
          <h2>HomeBuddy</h2>
        </div>

        <ul className="links">
          <li><a href="#mainpage">Home</a></li>
          <li><a href="#Servicess">Services</a></li>
          <li><a href="#aboutt">About Us</a></li>

          {/* LOGIN LINK */}
          <li>
            <Link to="/login" className="login-link">
              Login
            </Link>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-container">
          <div className="cont">
            <h1 className="hero-title">
              Trusted Maid Services at Your <span className="highlight">Doorstep</span>
            </h1>
            <p className="hero-description">
              Book professional, verified maids easily for a clean and healthy home. 
              Quality service you can trust, delivered with care and expertise.
            </p>

            <div className="hero-buttons">
              <a href="#how" className="btn btn-primary">
                <span>How it works</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <Link to="/login/customer" className="btn btn-secondary">
                Book Service Now
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">200+</div>
                <div className="stat-label">Verified Helpers</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Support</div>
              </div>
            </div>
          </div>

          <div className="hero-image">
            <div className="floating-icon icon-1">🧹</div>
            <div className="floating-icon icon-2">🏠</div>
            <div className="floating-icon icon-3">✨</div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Interface;
