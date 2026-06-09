import React, { useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'

const all = [
  { id: 1, brand: 'Apple', name: 'MacBook Air M3', price: 114900, original: 129900, rating: 5, reviews: 342, badge: 'New', icon: '💻', cat: 'Laptops' },
  { id: 2, brand: 'Dell', name: 'XPS 15 OLED', price: 134990, original: null, rating: 4, reviews: 178, badge: null, icon: '💻', cat: 'Laptops' },
  { id: 3, brand: 'Sony', name: 'WH-1000XM5', price: 24990, original: 29990, rating: 5, reviews: 891, badge: 'Sale', icon: '🎧', cat: 'Audio' },
  { id: 4, brand: 'JBL', name: 'Flip 6 Speaker', price: 9999, original: 13999, rating: 4, reviews: 673, badge: 'Sale', icon: '🔊', cat: 'Audio' },
  { id: 5, brand: 'Samsung', name: 'Galaxy S24 Ultra', price: 89999, original: null, rating: 4, reviews: 203, badge: 'Hot', icon: '📱', cat: 'Smartphones' },
  { id: 6, brand: 'Apple', name: 'iPhone 15 Pro Max', price: 159900, original: null, rating: 5, reviews: 520, badge: null, icon: '📱', cat: 'Smartphones' },
  { id: 7, brand: 'Apple', name: 'Apple Watch Ultra 2', price: 89900, original: null, rating: 5, reviews: 156, badge: 'New', icon: '⌚', cat: 'Wearables' },
  { id: 8, brand: 'Samsung', name: 'Odyssey G7 Monitor', price: 69999, original: null, rating: 4, reviews: 89, badge: null, icon: '🖥️', cat: 'Monitors' },
]

const cats = ['All', 'Laptops', 'Smartphones', 'Audio', 'Wearables', 'Monitors']

function Shop() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? all : all.filter(p => p.cat === active)

  return (
    <main className="shop-page">
      <div className="container">
        <div className="shop-header">
          <h1 className="section-title">All Products</h1>
          <span className="shop-count">{filtered.length} products</span>
        </div>
        <div className="filter-row">
          {cats.map(c => (
            <button key={c} className={`filter-btn ${active === c ? 'active' : ''}`} onClick={() => setActive(c)}>{c}</button>
          ))}
        </div>
        <div className="products-grid">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </main>
  )
}

export default Shop
