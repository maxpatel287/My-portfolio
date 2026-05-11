import { experience } from '../data/portfolio';
import './Experience.css';

export default function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="glow-blob experience__blob" />
      <div className="container experience__layout">
        {/* Left */}
        <div className="experience__left">
          <p className="section-label">Journey</p>
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            My professional journey — companies I've worked with, roles I've held, and impact I've delivered.
          </p>
        </div>

        {/* Timeline */}
        <div className="experience__timeline">
          {experience.map((item, i) => (
            <div
              key={i}
              className="exp-item"
              id={`exp-${i}`}
              style={{ '--exp-clr': item.color }}
            >
              <div className="exp-item__dot" />
              <div className="exp-item__card">
                <div className="exp-item__header">
                  <div>
                    <h3 className="exp-item__role">{item.role}</h3>
                    <span className="exp-item__company">{item.company}</span>
                  </div>
                  <span className="exp-item__period">{item.period}</span>
                </div>
                <p className="exp-item__desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
