import React from 'react';
import { MapPin, Award, Download } from 'lucide-react';
import { personalInfo } from '../mockData';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="section-header fade-in">
          <h2>About Me</h2>
          <div className="section-divider"></div>
        </div>

        <div className="about-content">
          <div className="about-image-container fade-in">
            {/* Placeholder for personal photo */}
            <div className="about-image-placeholder">
              <div className="placeholder-content">
                <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="60" cy="45" r="20" stroke="var(--accent-primary)" strokeWidth="2" />
                  <path d="M30 95C30 78.4315 43.4315 65 60 65C76.5685 65 90 78.4315 90 95" stroke="var(--accent-primary)" strokeWidth="2" />
                </svg>
                <p className="placeholder-text">Your Photo Here</p>
              </div>
            </div>
            <div className="about-image-border"></div>
          </div>

          <div className="about-text fade-in">
            <div className="about-info">
              <div className="info-item">
                <MapPin size={20} />
                <span>{personalInfo.location}</span>
              </div>
              <div className="info-item">
                <Award size={20} />
                <span>{personalInfo.title}</span>
              </div>
            </div>

            <p className="about-bio">{personalInfo.bio}</p>

            <div className="about-highlights">
              <div className="highlight-item">
                <h3>2+</h3>
                <p>Years Experience</p>
              </div>
              <div className="highlight-item">
                <h3>10+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="highlight-item">
                <h3>3+</h3>
                <p>Technologies Mastered</p>
              </div>
            </div>

            <a href={personalInfo.resumeUrl} download className="btn btn-primary" style={{ marginTop: '2rem' }}>
              <Download size={20} />
              Download Full Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;