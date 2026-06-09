import React from 'react'

const reviews = [
  { name: 'Priya Sharma', role: 'Designer', avatar: '👩‍🎨', text: 'Laptop arrived in perfect condition. Volta delivery is super fast and packaging is top notch. Will definitely buy again.', rating: 5 },
  { name: 'Rahul Mehta', role: 'Engineer', avatar: '👨‍💻', text: 'Bought Sony headphones — best sound at this price range. Customer support was also very quick to respond.', rating: 5 },
  { name: 'Ananya Desai', role: 'Creator', avatar: '👩‍💼', text: 'Finally a store that feels trustworthy online. Every product is genuine and prices are fair. Highly recommend.', rating: 5 },
]

function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="section-tag">What people say</span>
          <h2 className="section-title">Loved by Thousands</h2>
        </div>
        <div className="testimonials-grid">
          {reviews.map(r => (
            <div className="testimonial-card" key={r.name}>
              <div className="testi-stars">{'★'.repeat(r.rating)}</div>
              <p className="testi-text">"{r.text}"</p>
              <div className="testi-author">
                <div className="testi-avatar">{r.avatar}</div>
                <div>
                  <p className="testi-name">{r.name}</p>
                  <p className="testi-role">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
