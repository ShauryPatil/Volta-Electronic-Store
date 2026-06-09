import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const init = [
  { id: 1, brand: 'Apple', name: 'MacBook Air M3', price: 114900, qty: 1, icon: '💻' },
  { id: 2, brand: 'Sony', name: 'WH-1000XM5', price: 24990, qty: 1, icon: '🎧' },
  { id: 3, brand: 'Samsung', name: 'Galaxy S24 Ultra', price: 89999, qty: 1, icon: '📱' },
]

function Cart() {
  const [items, setItems] = useState(init)

  const changeQty = (id, d) => setItems(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + d) } : i))
  const remove = (id) => setItems(prev => prev.filter(i => i.id !== id))

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)

  return (
    <main className="cart-page">
      <div className="container">
        <h1 className="section-title" style={{ marginBottom: '32px' }}>Your Cart</h1>

        {items.length === 0 ? (
          <div className="empty-cart">
            <span className="icon">🛒</span>
            <p>Your cart is empty.</p>
            <Link to="/shop"><button className="btn-blue">Start Shopping</button></Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-list">
              {items.map(item => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-img">{item.icon}</div>
                  <div className="cart-item-info">
                    <p className="cart-item-brand">{item.brand}</p>
                    <p className="cart-item-name">{item.name}</p>
                    <p className="cart-item-price">₹{item.price.toLocaleString('en-IN')} each</p>
                  </div>
                  <div className="qty-control">
                    <button onClick={() => changeQty(item.id, -1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => changeQty(item.id, 1)}>+</button>
                  </div>
                  <p className="cart-item-total">₹{(item.price * item.qty).toLocaleString('en-IN')}</p>
                  <button className="remove-btn" onClick={() => remove(item.id)}>✕</button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>
              <div className="summary-row"><span>Subtotal</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
              <div className="summary-row"><span>Delivery</span><span className="free-tag">Free</span></div>
              <div className="summary-row total"><span>Total</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
              <button className="btn-blue checkout-btn">Proceed to Checkout</button>
              <br /><br />
              <Link to="/shop" style={{ fontSize: '13px', color: '#94a3b8' }}>← Continue Shopping</Link>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

export default Cart
