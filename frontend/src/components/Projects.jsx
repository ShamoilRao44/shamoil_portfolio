import React from 'react';
import { ExternalLink, Github, Wrench } from 'lucide-react';
import { projects } from '../mockData';
import './Projects.css';

const Projects = () => {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-header fade-in">
          <h2>Featured Projects</h2>
          <div className="section-divider"></div>
          <p className="section-description">
            A showcase of my work and contributions
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div key={project.id} className="project-card fade-in" style={{ animationDelay: `${idx * 0.15}s` }}>
              {/* Placeholder for project image */}
              <div className="project-image-placeholder">
                <div className="placeholder-overlay">
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="15" y="20" width="50" height="40" rx="4" stroke="var(--accent-primary)" strokeWidth="2" />
                    <circle cx="30" cy="35" r="5" stroke="var(--accent-primary)" strokeWidth="2" />
                    <path d="M15 50 L30 40 L45 48 L65 35" stroke="var(--accent-primary)" strokeWidth="2" />
                  </svg>
                  <p className="placeholder-text">Project Screenshot</p>
                </div>
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((tech, techIdx) => (
                    <span key={techIdx} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <ul className="project-features">
                  {project.features.map((feature, featIdx) => (
                    <li key={featIdx}>{feature}</li>
                  ))}
                </ul>

                <div className="project-links">
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                      <Github size={18} />
                      GitHub
                    </a>
                  )}
                  {!project.demoUrl && !project.githubUrl && (
                    <span className="project-link disabled">
                      <Wrench size={18} />
                      In Development
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;