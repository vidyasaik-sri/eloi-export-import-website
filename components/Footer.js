'use client'

import Link from 'next/link'

export default function Footer() {
  const handleSmoothScroll = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      const offsetTop = target.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      })
    }
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="logo">
              <svg className="logo-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 70 L50 30 L80 70 L50 50 Z" fill="#1E90FF"/>
                <path d="M20 70 L50 50 L50 70 Z" fill="#FF1744"/>
              </svg>
              <span className="logo-text">
                <span className="logo-primary">ELOI</span>
                <span className="logo-secondary">Consulting</span>
              </span>
            </div>
            <p className="footer-description">
              Your trusted partner in international trade and commerce.
            </p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home" onClick={(e) => handleSmoothScroll(e, '#home')}>Home</a></li>
              <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Services</a></li>
              <li><a href="#about" onClick={(e) => handleSmoothScroll(e, '#about')}>About</a></li>
              <li><a href="#contact" onClick={(e) => handleSmoothScroll(e, '#contact')}>Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Services</h3>
            <ul>
              <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Import Services</a></li>
              <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Export Services</a></li>
              <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Customs Clearance</a></li>
              <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Logistics & Shipping</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <ul>
              <li>123 Business Street</li>
              <li>Trade District, TD 12345</li>
              <li>+1 (555) 123-4567</li>
              <li>info@eloi-consulting.com</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 ELOI Consulting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

