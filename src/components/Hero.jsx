import React from 'react'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <span className="section-tag">New arrivals 2025</span>
          <h1>Power Your<br /><span>World.</span></h1>
          <p>Premium electronics engineered for people who demand more. From laptops to audiophile gear.</p>
          <div className="hero-buttons">
            <Link to="/shop"><button className="btn-blue">Shop Now →</button></Link>
            <Link to="/about"><button className="btn-outline">Learn More</button></Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <strong>200+</strong>
              <span>Products</span>
            </div>
            <div className="hero-stat">
              <strong>50K+</strong>
              <span>Customers</span>
            </div>
            <div className="hero-stat">
              <strong>4.9★</strong>
              <span>Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
