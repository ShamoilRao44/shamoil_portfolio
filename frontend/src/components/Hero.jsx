import React from 'react';
import { Github, Linkedin, Mail, ArrowDown, Download } from 'lucide-react';
import { personalInfo } from '../mockData';
import './Hero.css';

const Hero = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section">
      {/* Background SVG Pattern */}
      <div className="hero-background">
        <svg className="hero-svg" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#00d9ff', stopOpacity: 0.1 }} />
              <stop offset="100%" style={{ stopColor: '#14b8a6', stopOpacity: 0.05 }} />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="80" fill="url(#grad1)" />
          <circle cx="1100" cy="150" r="120" fill="url(#grad1)" />
          <circle cx="200" cy="600" r="60" fill="url(#grad1)" />
          <circle cx="1000" cy="700" r="100" fill="url(#grad1)" />
        </svg>
      </div>

      <div className="container hero-container">
        <div className="hero-content fade-in">
          <div className="hero-label">
            <span>Available for opportunities</span>
          </div>
          
          <h1 className="hero-title">
            Hi, I'm <span className="text-gradient">{personalInfo.name}</span>
          </h1>
          
          <p className="hero-subtitle">{personalInfo.title}</p>
          
          <p className="hero-description">
            {personalInfo.tagline}
          </p>

          <div className="hero-cta">
            <a href="#contact" className="btn btn-primary">
              <Mail size={20} />
              Get In Touch
            </a>
            <a href={personalInfo.resumeUrl} download className="btn btn-outline">
              <Download size={20} />
              Download Resume
            </a>
            <a href="#projects" className="btn btn-outline">
              View Projects
            </a>
          </div>

          <div className="hero-social">
            <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="social-link">
              <Github size={24} />
            </a>
            <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
              <Linkedin size={24} />
            </a>
            <a href={personalInfo.social.email} className="social-link">
              <Mail size={24} />
            </a>
          </div>
        </div>

        <button onClick={scrollToAbout} className="scroll-indicator" aria-label="Scroll to about section">
          <ArrowDown size={24} />
        </button>
      </div>
    </section>
  );
};

export default Hero;