import React from 'react';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { experience } from '../mockData';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="section-header fade-in">
          <h2>Work Experience</h2>
          <div className="section-divider"></div>
          <p className="section-description">
            Professional journey and contributions
          </p>
        </div>

        <div className="experience-timeline">
          {experience.map((exp, idx) => (
            <div key={exp.id} className="experience-item fade-in" style={{ animationDelay: `${idx * 0.2}s` }}>
              <div className="timeline-marker">
                <div className={`marker-dot ${exp.current ? 'active' : ''}`}></div>
                <div className="marker-line"></div>
              </div>

              <div className="experience-card">
                <div className="experience-header">
                  <div>
                    <h3 className="experience-role">{exp.role}</h3>
                    <div className="experience-company">
                      <Briefcase size={16} />
                      <span>{exp.company}</span>
                    </div>
                  </div>
                  {exp.current && <span className="current-badge">Current</span>}
                </div>

                <div className="experience-meta">
                  <div className="meta-item">
                    <Calendar size={16} />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="meta-item">
                    <MapPin size={16} />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <ul className="experience-description">
                  {exp.description.map((item, descIdx) => (
                    <li key={descIdx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;