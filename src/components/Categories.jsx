import React from 'react'
import { Link } from 'react-router-dom'

const cats = [
  { icon: '💻', name: 'Laptops', count: '48 items' },
  { icon: '📱', name: 'Smartphones', count: '62 items' },
  { icon: '🎧', name: 'Audio', count: '35 items' },
  { icon: '⌚', name: 'Wearables', count: '29 items' },
  { icon: '🖥️', name: 'Monitors', count: '21 items' },
  { icon: '🎮', name: 'Gaming', count: '41 items' },
]

function Categories() {
  return (
    <section className="categories">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-tag">Browse by type</span>
            <h2 className="section-title">Shop by Category</h2>
          </div>
          <Link to="/shop"><button className="btn-outline">View All</button></Link>
        </div>
        <div className="cat-grid">
          {cats.map(c => (
            <Link to="/shop" key={c.name}>
              <div className="cat-card">
                <span className="cat-icon">{c.icon}</span>
                <p className="cat-name">{c.name}</p>
                <p className="cat-count">{c.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories
