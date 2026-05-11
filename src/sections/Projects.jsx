import { useState } from 'react';
import { projects } from '../data/portfolio';
import './Projects.css';

const FILTERS = ['All', 'Featured', 'React', 'Python', 'Next.js'];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filtered = projects.filter((p) => {
    if (filter === 'All') return true;
    if (filter === 'Featured') return p.featured;
    return p.tags.some((t) => t.toLowerCase().includes(filter.toLowerCase()));
  });

  return (
    <section className="projects section" id="projects">
      <div className="glow-blob projects__blob" />
      <div className="container">
        {/* Header */}
        <div className="projects__header">
          <p className="section-label">Portfolio</p>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            A selection of real-world projects — from AI tools to dashboards. Each one built with care for performance, design, and user experience.
          </p>
        </div>

        {/* Filters */}
        <div className="projects__filters" role="group" aria-label="Project filters">
          {FILTERS.map((f) => (
            <button
              key={f}
              id={`filter-${f.toLowerCase()}`}
              className={`projects__filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="projects__grid">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article
      className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
      id={`project-${project.id}`}
      style={{ '--accent-clr': project.color }}
    >
      {/* Top bar */}
      <div className="project-card__top">
        <span className="project-card__emoji">{project.emoji}</span>
        {project.featured && (
          <span className="project-card__badge">⭐ Featured</span>
        )}
        <div className="project-card__links">
          <a href={project.repo} target="_blank" rel="noreferrer" className="project-card__link" aria-label="GitHub repo">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </a>
          <a href={project.live} target="_blank" rel="noreferrer" className="project-card__link" aria-label="Live site">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Content */}
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__desc">{project.description}</p>

      {/* Tags */}
      <div className="project-card__tags">
        {project.tags.map((tag, i) => (
          <span key={i} className="project-card__tag">{tag}</span>
        ))}
      </div>

      {/* Bottom glow bar */}
      <div className="project-card__glow-bar" />
    </article>
  );
}
