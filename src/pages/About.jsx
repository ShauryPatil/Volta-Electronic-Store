import React from 'react'

const team = [
  { name: 'Aryan Kapoor', role: 'CEO & Founder', emoji: '👨‍💼' },
  { name: 'Meera Joshi', role: 'Head of Product', emoji: '👩‍💻' },
  { name: 'Vikram Nair', role: 'Lead Engineer', emoji: '👨‍🔧' },
]

function About() {
  return (
    <main className="about-page">
      <div className="container">
        <div className="about-intro">
          <span className="section-tag">Our story</span>
          <h1 className="section-title">Built for those who<br />want the best.</h1>
          <p>Volta was founded in 2020 with a simple belief — people deserve access to premium electronics without compromising on trust, quality, or service.</p>
        </div>

        <div className="about-stats">
          <div className="about-stat"><strong>4+</strong><span>Years in Business</span></div>
          <div className="about-stat"><strong>200+</strong><span>Products</span></div>
          <div className="about-stat"><strong>50K+</strong><span>Orders Delivered</span></div>
          <div className="about-stat"><strong>4.9★</strong><span>Avg. Rating</span></div>
        </div>

        <div style={{ marginBottom: '60px' }}>
          <span className="section-tag">The people behind Volta</span>
          <h2 className="section-title">Meet the Team</h2>
          <div className="team-grid">
            {team.map(m => (
              <div className="team-card" key={m.name}>
                <div className="team-avatar">{m.emoji}</div>
                <p className="team-name">{m.name}</p>
                <p className="team-role">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

export default About
