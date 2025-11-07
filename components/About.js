'use client'

import { useEffect, useRef } from 'react'

const stats = [
  { number: '500+', label: 'Successful Shipments' },
  { number: '50+', label: 'Countries Served' },
  { number: '98%', label: 'Client Satisfaction' }
]

export default function About() {
  const statRefs = useRef([])

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1'
            entry.target.style.transform = 'translateY(0)'
          }, index * 100)
        }
      })
    }, observerOptions)

    statRefs.current.forEach((stat) => {
      if (stat) {
        stat.style.opacity = '0'
        stat.style.transform = 'translateY(30px)'
        stat.style.transition = 'opacity 0.6s ease, transform 0.6s ease'
        observer.observe(stat)
      }
    })

    return () => {
      statRefs.current.forEach((stat) => {
        if (stat) observer.unobserve(stat)
      })
    }
  }, [])

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">About ELOI Consulting</h2>
            <p className="about-description">
              ELOI Consulting is a leading provider of import and export services, 
              dedicated to facilitating seamless international trade. With years of 
              experience and a global network of partners, we help businesses navigate 
              the complexities of cross-border commerce.
            </p>
            <p className="about-description">
              Our team of experts ensures compliance with international regulations, 
              optimizes supply chains, and provides personalized solutions that drive 
              your business forward. We combine industry knowledge with cutting-edge 
              technology to deliver exceptional results.
            </p>
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  ref={(el) => (statRefs.current[index] = el)}
                  className="stat-item"
                >
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

