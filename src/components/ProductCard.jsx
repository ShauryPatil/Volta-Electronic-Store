import React, { useState } from 'react'

function ProductCard({ product }) {
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <div className="product-card">
      {product.badge && (
        <span className={`product-badge badge-${product.badge.toLowerCase()}`}>{product.badge}</span>
      )}
      <div className="product-img">{product.icon}</div>
      <div className="product-body">
        <p className="product-brand">{product.brand}</p>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-stars">
          {'★'.repeat(product.rating)}{'☆'.repeat(5 - product.rating)}
          <span>({product.reviews})</span>
        </div>
        <div className="product-footer">
          <div>
            <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
            {product.original && (
              <span className="product-price-old">₹{product.original.toLocaleString('en-IN')}</span>
            )}
          </div>
          <button className={`add-btn ${added ? 'done' : ''}`} onClick={handleAdd}>
            {added ? '✓' : '+'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
