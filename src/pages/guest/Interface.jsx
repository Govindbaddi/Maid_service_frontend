import React from "react";
import { Link } from "react-router-dom";
import "./Interface.css";

const Interface = () => {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">
          {/* LEFT: LOGO */}
          <div className="brand">
            <img src="/Images/logo.png" alt="HomeBuddy Logo" />
            <span>HomeBuddy</span>
          </div>

          {/* RIGHT: NAVIGATION */}
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <li>
              <Link to="/login" className="nav-login">Login</Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-container">
          {/* LEFT CONTENT */}
          <div className="hero-content">
            <h1>
              Trusted Maid Services
              <span>At Your Doorstep</span>
            </h1>

            <p>
              HomeBuddy helps you book verified and background-checked helpers
              for everyday household needs like cooking, cleaning, pet care,
              and babysitting — safely and reliably.
            </p>

            <div className="hero-actions">
              <Link to="/login/customer" className="btn-primary">
                Book a Service
              </Link>

              <a href="#how" className="btn-secondary">
                How it Works
              </a>
            </div>

            <div className="hero-trust">
              <div>✔ Verified Professionals</div>
              <div>✔ Background Checked</div>
              <div>✔ 24/7 Customer Support</div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="hero-visual">
            <img
              src="/Images/maid.png"
              alt="Professional Maid"
              onError={(e) => {
                e.target.src = "/Images/logo.png";
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Interface;
