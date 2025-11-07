'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false)
  }

  const handleSmoothScroll = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      const offsetTop = target.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="nav-wrapper">
          <Link href="/" className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <svg className="logo-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 70 L50 30 L80 70 L50 50 Z" fill="#1E90FF"/>
              <path d="M20 70 L50 50 L50 70 Z" fill="#FF1744"/>
            </svg>
            <span className="logo-text">
              <span className="logo-primary">ELOI</span>
              <span className="logo-secondary">Consulting</span>
            </span>
          </Link>
          <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
            <li>
              <a href="#home" className="nav-link" onClick={(e) => handleSmoothScroll(e, '#home')}>
                Home
              </a>
            </li>
            <li>
              <a href="#services" className="nav-link" onClick={(e) => handleSmoothScroll(e, '#services')}>
                Services
              </a>
            </li>
            <li>
              <a href="#about" className="nav-link" onClick={(e) => handleSmoothScroll(e, '#about')}>
                About
              </a>
            </li>
            <li>
              <a href="#contact" className="nav-link" onClick={(e) => handleSmoothScroll(e, '#contact')}>
                Contact
              </a>
            </li>
          </ul>
          <button 
            className="mobile-menu-toggle" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  )
}

