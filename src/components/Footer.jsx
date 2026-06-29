import React from 'react'
import { FiGithub, FiMail } from 'react-icons/fi'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <a href="#hero" className="footer-logo">bundi.dev</a>

          <nav className="footer-links">
            {navLinks.map(l => (
              <a key={l.label} href={l.href}>{l.label}</a>
            ))}
          </nav>

          <div className="footer-socials">
            <a
              href="https://github.com/WilsonBundi"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>
            <a href="mailto:bundiiwilson@gmail.com" aria-label="Email">
              <FiMail />
            </a>
          </div>

          <p className="footer-copy">
            &copy; {year} <span>Bundi Wilson</span>. Built with React &amp; Supabase.
          </p>
        </div>
      </div>
    </footer>
  )
}
