import React from "react";
import "./Interface.css";

const Interface = () => {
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

          {/* LOGIN DROPDOWN */}
          <li className="dropdown">
            <a href="#" className="login-link">Login ▾</a>

            <ul className="dropdown-menu">
              <li><a href="/login/customer">Customer</a></li>
              <li><a href="/login/helper">Helper</a></li>
              <li><a href="/login/admin">Admin</a></li>
            </ul>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="cont">
          <h1>Trusted Maid Services at Your Doorstep</h1>
          <p>
            Book professional, verified maids easily for a clean and healthy home.
          </p>

          <button><a href="#how">How it works</a></button>
          <button>Book Service</button>
        </div>

        <div className="img">🧹🏠</div>
      </section>
    </>
  );
};

export default Interface;
