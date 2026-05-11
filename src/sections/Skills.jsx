import { skills } from '../data/portfolio';
import './Skills.css';

export default function Skills() {
  return (
    <section className="skills section" id="skills">
      {/* Background decoration */}
      <div className="glow-blob skills__blob" />

      <div className="container">
        <div className="skills__header">
          <p className="section-label">What I Know</p>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-subtitle">
            A curated toolkit built over years of shipping real-world products — from pixel-perfect UIs to scalable backend systems.
          </p>
        </div>

        <div className="skills__grid">
          {skills.map((group, i) => (
            <div key={i} className="skills__card" style={{ '--delay': `${i * 0.1}s` }}>
              <div className="skills__card-header">
                <span className="skills__icon">{group.icon}</span>
                <h3 className="skills__category">{group.category}</h3>
              </div>
              <div className="skills__tags">
                {group.items.map((skill, j) => (
                  <span key={j} className="skills__tag" id={`skill-${skill.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
