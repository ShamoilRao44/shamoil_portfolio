import React from 'react';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { education } from '../mockData';
import './Education.css';

const Education = () => {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        <div className="section-header fade-in">
          <h2>Education</h2>
          <div className="section-divider"></div>
          <p className="section-description">
            Academic background and qualifications
          </p>
        </div>

        <div className="education-grid">
          {education.map((edu, idx) => (
            <div key={edu.id} className="education-card fade-in" style={{ animationDelay: `${idx * 0.15}s` }}>
              {/* Placeholder for institution logo */}
              <div className="education-logo-placeholder">
                <div className="logo-content">
                  <GraduationCap size={40} />
                  <p className="placeholder-text">Institution Logo</p>
                </div>
              </div>

              <div className="education-content">
                <h3 className="education-degree">{edu.degree}</h3>
                <p className="education-institution">{edu.institution}</p>

                <div className="education-meta">
                  <div className="meta-item">
                    <Calendar size={16} />
                    <span>{edu.duration}</span>
                  </div>
                  <div className="meta-item">
                    <MapPin size={16} />
                    <span>{edu.location}</span>
                  </div>
                </div>

                <div className="education-grade">
                  <span className="grade-label">CGPA/GPA:</span>
                  <span className="grade-value">{edu.cgpa}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;