'use client'

import Link from 'next/link'

export default function Hero() {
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
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Global Trade <span className="text-blue">Solutions</span><br/>
            <span className="text-red">Import & Export</span> Excellence
          </h1>
          <p className="hero-description">
            Connecting businesses worldwide with seamless import and export services. 
            Your trusted partner in international trade.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary" onClick={(e) => handleSmoothScroll(e, '#contact')}>
              Get Started
            </a>
            <a href="#services" className="btn btn-secondary" onClick={(e) => handleSmoothScroll(e, '#services')}>
              Our Services
            </a>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  )
}

