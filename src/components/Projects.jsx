import React, { useState } from 'react'
import { FiGithub, FiExternalLink, FiShoppingBag, FiMessageSquare, FiBook, FiHeart, FiHome, FiDollarSign, FiCode } from 'react-icons/fi'
import { projects } from '../data/data'

const categoryIcons = {
  'E-Commerce': <FiShoppingBag />,
  'Social Media': <FiMessageSquare />,
  'Education': <FiBook />,
  'Healthcare': <FiHeart />,
  'Real Estate': <FiHome />,
  'Finance': <FiDollarSign />,
}

const categories = ['All', ...new Set(projects.map(p => p.category))]

export default function Projects() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All'
    ? projects
    : projects.filter(p => p.category === active)

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Projects</h2>
          <div className="section-line" />
          <p className="section-subtitle">Things I've built</p>
        </div>

        <div className="projects-filter">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map(project => (
            <div
              key={project.id}
              className={`project-card ${project.featured ? 'featured' : ''}`}
            >
              <div className="project-top">
                <span className="project-icon">
                  {categoryIcons[project.category] || <FiCode />}
                </span>
                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                    >
                      <FiGithub />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Live Demo"
                    >
                      <FiExternalLink />
                    </a>
                  )}
                </div>
              </div>

              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech.map(t => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
