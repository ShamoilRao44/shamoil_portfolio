import React from 'react';
import { Heart } from 'lucide-react';
import { personalInfo } from '../mockData';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-text">
            <p>
              © {currentYear} {personalInfo.name}. Built with <Heart size={16} className="heart-icon" /> using React & FastAPI
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;