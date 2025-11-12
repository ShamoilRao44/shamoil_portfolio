import React from 'react';
import { Mail, Phone, Linkedin, Github, MapPin, Send } from 'lucide-react';
import { personalInfo } from '../mockData';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-header fade-in">
          <h2>Get In Touch</h2>
          <div className="section-divider"></div>
          <p className="section-description">
            Let's connect and discuss your next project
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info fade-in">
            <div className="contact-item">
              <div className="contact-icon">
                <Mail size={24} />
              </div>
              <div className="contact-details">
                <h4>Email</h4>
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <Phone size={24} />
              </div>
              <div className="contact-details">
                <h4>Phone</h4>
                <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <MapPin size={24} />
              </div>
              <div className="contact-details">
                <h4>Location</h4>
                <p>{personalInfo.location}</p>
              </div>
            </div>

            <div className="contact-social">
              <h4>Connect on Social</h4>
              <div className="social-links">
                <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="social-btn">
                  <Github size={20} />
                  GitHub
                </a>
                <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn">
                  <Linkedin size={20} />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-container fade-in">
            <div className="form-decoration">
              <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="formGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#00d9ff', stopOpacity: 0.2 }} />
                    <stop offset="100%" style={{ stopColor: '#14b8a6', stopOpacity: 0.1 }} />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="40" fill="url(#formGrad)" />
                <circle cx="350" cy="100" r="60" fill="url(#formGrad)" />
                <circle cx="100" cy="250" r="30" fill="url(#formGrad)" />
                <path d="M 0 150 Q 100 100 200 150 T 400 150" stroke="var(--accent-primary)" strokeWidth="1" fill="none" opacity="0.3" />
              </svg>
            </div>
            
            <div className="cta-box">
              <Send size={48} className="cta-icon" />
              <h3>Ready to collaborate?</h3>
              <p>Feel free to reach out via email or connect with me on LinkedIn. I'm always open to discussing new projects and opportunities.</p>
              <a href={`mailto:${personalInfo.email}`} className="btn btn-primary">
                <Mail size={20} />
                Send Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;