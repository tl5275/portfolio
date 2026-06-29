import React from 'react';
import { FaGithub, FaLinkedinIn, FaRegEnvelope } from 'react-icons/fa';
import { resumeData } from '../../data/resumeData';
import './Footer.css';

export default function Footer() {
  const { github, linkedin, email } = resumeData.personalInfo;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <div className="footer-left">
        &copy; {currentYear} Tufan Layek. All rights reserved.
      </div>
      
      <div className="footer-right">
        <div className="footer-credits">
          Designed & Built by <span>Tufan Layek</span>
        </div>
        
        <div className="footer-socials">
          <a href={github} target="_blank" rel="noopener noreferrer" className="social-icon-btn" style={{ width: '36px', height: '36px', fontSize: '1rem' }}>
            <FaGithub />
          </a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="social-icon-btn" style={{ width: '36px', height: '36px', fontSize: '1rem' }}>
            <FaLinkedinIn />
          </a>
          <a href={`mailto:${email}`} className="social-icon-btn" style={{ width: '36px', height: '36px', fontSize: '1rem' }}>
            <FaRegEnvelope />
          </a>
        </div>
      </div>
    </footer>
  );
}
