import React from 'react'
import './Whyus.css'

const Whyus = () => {
  return (
    <>
        <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Professional Service</h3>
              <p>Experienced and trained staff dedicated to providing the best service</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🕐</div>
              <h3>Flexible Scheduling</h3>
              <p>Book at your convenience with flexible time slots</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Trusted & Insured</h3>
              <p>Fully insured and background-checked professionals</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💯</div>
              <h3>100% Satisfaction</h3>
              <p>We guarantee your satisfaction or we'll make it right</p>
            </div>
          </div>
        </div>
      </section> 
    </>
  )
}

export default Whyus
