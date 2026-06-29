import React from 'react'
import { FiGithub, FiMail, FiPhone, FiArrowDown } from 'react-icons/fi'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg" />
      <div className="hero-grid" />

      <div className="container">
        <div className="hero-content">
          <h1 className="hero-name">
            I'm <span className="highlight">Bundi Wilson</span>
          </h1>

          <p className="hero-title">
            Software Engineer & ICT Professional
          </p>

          <p className="hero-desc">
            A Software Engineering graduate passionate about building web applications,
            managing ICT infrastructure, and turning ideas into reliable digital solutions.
            Currently interning at the University of Nairobi.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn-outline">
              Get In Touch
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/WilsonBundi" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub />
            </a>
            <a href="mailto:bundiiwilson@gmail.com" aria-label="Email">
              <FiMail />
            </a>
            <a href="tel:+254714978525" aria-label="Phone">
              <FiPhone />
            </a>
          </div>
        </div>
      </div>

      <a href="#about" className="hero-scroll" aria-label="Scroll down">
        <span>scroll</span>
        <FiArrowDown />
      </a>
    </section>
  )
}
