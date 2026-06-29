import React from 'react'
import { FiUser } from 'react-icons/fi'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-grid">

          <div className="about-avatar">
            <div className="avatar-wrapper">
              <img src="/wilson.jpg" alt="Bundi Wilson" className="avatar-img" />
            </div>
            <div className="avatar-ring" />
          </div>

          <div className="about-text">
            <div className="section-header">
              <h2 className="section-title">About Me</h2>
              <div className="section-line" />
              <p className="section-subtitle">A little bit about who I am</p>
            </div>

            <p>
              I'm a Software Engineering graduate from Kirinyaga University with hands-on
              experience gained through internships at the Public Service Commission
              (University of Nairobi) and the ICT Authority.
            </p>
            <p>
              My work spans web application development, ICT infrastructure support,
              computer networking, database management, and systems administration.
              I enjoy bridging the gap between software and hardware to deliver
              efficient, secure, and reliable technology solutions.
            </p>
            <p>
              I'm currently contributing to the Teaching Practice Assessment Portal
              at the University of Nairobi and always looking for opportunities to
              grow, collaborate, and make an impact.
            </p>

            <div className="about-info">
              <div className="info-item">
                <label>Location</label>
                <span>Nairobi, Kenya</span>
              </div>
              <div className="info-item">
                <label>Email</label>
                <span>bundiiwilson@gmail.com</span>
              </div>
              <div className="info-item">
                <label>Phone</label>
                <span>+254 714 978 525</span>
              </div>
              <div className="info-item">
                <label>Degree</label>
                <span>BSc Software Engineering</span>
              </div>
            </div>

            <div className="available-badge">
              <span className="dot" />
              Available for opportunities
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
