import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">⚡<span>Volta</span></Link>
        <ul className="navbar-links">
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/shop">Shop</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
        </ul>
        <Link to="/cart" className="navbar-cart">
          🛒<span className="cart-badge">3</span>
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
