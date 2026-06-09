import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link to="/" className="footer-logo">⚡<span>Volta</span></Link>
            <p className="footer-about">Premium electronics for people who demand more.</p>
          </div>
          <div>
            <p className="footer-col-title">Shop</p>
            <div className="footer-col">
              <Link to="/shop">Laptops</Link>
              <Link to="/shop">Smartphones</Link>
              <Link to="/shop">Audio</Link>
              <Link to="/shop">Wearables</Link>
            </div>
          </div>
          <div>
            <p className="footer-col-title">Company</p>
            <div className="footer-col">
              <Link to="/about">About</Link>
              <a href="#">Careers</a>
              <a href="#">Blog</a>
            </div>
          </div>
          <div>
            <p className="footer-col-title">Support</p>
            <div className="footer-col">
              <a href="#">Help Center</a>
              <a href="#">Track Order</a>
              <a href="#">Returns</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Volta Electronics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
