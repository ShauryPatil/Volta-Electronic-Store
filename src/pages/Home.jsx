import React from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Categories from '../components/Categories.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Testimonials from '../components/Testimonials.jsx'

const featured = [
  { id: 1, brand: 'Apple', name: 'MacBook Air M3', price: 114900, original: 129900, rating: 5, reviews: 342, badge: 'New', icon: '💻' },
  { id: 2, brand: 'Sony', name: 'WH-1000XM5', price: 24990, original: 29990, rating: 5, reviews: 891, badge: 'Sale', icon: '🎧' },
  { id: 3, brand: 'Samsung', name: 'Galaxy S24 Ultra', price: 89999, original: null, rating: 4, reviews: 203, badge: 'Hot', icon: '📱' },
  { id: 4, brand: 'Apple', name: 'Apple Watch Ultra 2', price: 89900, original: null, rating: 5, reviews: 156, badge: 'New', icon: '⌚' },
]

function Home() {
  return (
    <main>
      <Hero />
      <Categories />

      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-tag">Handpicked for you</span>
              <h2 className="section-title">Featured Products</h2>
            </div>
            <Link to="/shop"><button className="btn-outline">View All</button></Link>
          </div>
          <div className="products-grid">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="trust-bar">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-item">
              <span className="trust-icon">🚀</span>
              <strong>Free Delivery</strong>
              <p>On orders above ₹999</p>
            </div>
            <div className="trust-item">
              <span className="trust-icon">🔒</span>
              <strong>Secure Payments</strong>
              <p>UPI, cards, wallets</p>
            </div>
            <div className="trust-item">
              <span className="trust-icon">↩️</span>
              <strong>Easy Returns</strong>
              <p>7-day return policy</p>
            </div>
            <div className="trust-item">
              <span className="trust-icon">💬</span>
              <strong>24/7 Support</strong>
              <p>Always here for you</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
