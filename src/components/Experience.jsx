import React from 'react'
import { experiences } from '../data/data'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Experience</h2>
          <div className="section-line" />
          <p className="section-subtitle">My professional journey so far</p>
        </div>

        <div className="timeline">
          {experiences.map(exp => (
            <div key={exp.id} className="timeline-item">
              <div className={`timeline-dot ${exp.current ? 'current' : ''}`} />
              <div className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <p className="timeline-role">{exp.role}</p>
                    <p className="timeline-company">{exp.company}</p>
                    {exp.current && <span className="current-badge">Current</span>}
                  </div>
                  <span className="timeline-period">{exp.period}</span>
                </div>
                <ul>
                  {exp.description.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
