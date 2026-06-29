import React from 'react'
import { FiAward, FiBookOpen } from 'react-icons/fi'
import { education } from '../data/data'

const eduIcons = { 1: <FiAward />, 2: <FiBookOpen /> }

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Education</h2>
          <div className="section-line" />
          <p className="section-subtitle">My academic background</p>
        </div>

        <div className="education-grid">
          {education.map(edu => (
            <div key={edu.id} className="edu-card">
              <div className="edu-icon">{eduIcons[edu.id]}</div>
              <h3>{edu.degree}</h3>
              <p className="edu-institution">{edu.institution}</p>
              <p className="edu-grade">{edu.grade}</p>
              <p className="edu-period">{edu.period}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
