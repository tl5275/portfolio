import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiFileText, FiDownload, FiExternalLink } from 'react-icons/fi';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { resumeData } from '../../data/resumeData';
import './Contact.css';

export default function Contact() {
  const { email, phone, linkedin, github, resumeUrl } = resumeData.personalInfo;

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        
        {/* Left Column: Get in touch & Availability */}
        <div className="contact-left-col">
          <div className="section-title-container">
            <span className="section-num">07 // CORRESPONDENCE</span>
            <h2 className="section-title">Get In Touch</h2>
          </div>

          <p className="contact-intro-text">
            I am currently seeking opportunities to apply my skills in RTL Design, ASIC Physical Design flow, and Embedded Hardware development. Whether you'd like to discuss a potential role, review my work, or collaborate on silicon architectures, let's connect.
          </p>

          {/* Availability Status Badge Card */}
          <motion.div 
            className="availability-badge-card glass-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="availability-status">
              <span className="pulse-green-dot">🟢</span>
              <span className="availability-title">Available for:</span>
            </div>
            <ul className="availability-list">
              <li>Summer Internships</li>
              <li>Digital IC Design</li>
              <li>RTL Design</li>
              <li>ASIC Physical Design</li>
              <li>Embedded Systems</li>
            </ul>
          </motion.div>
        </div>

        {/* Right Column: Premium Contact Cards */}
        <div className="contact-right-col">
          <div className="contact-cards-grid">
            
            {/* Email Card */}
            <motion.a 
              href={`mailto:${email}`}
              className="contact-card glass-panel clickable-card"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              aria-label={`Send email to ${email}`}
            >
              <div className="card-icon-wrapper"><FiMail /></div>
              <div className="card-details">
                <span className="card-label">Email</span>
                <span className="card-value">{email}</span>
              </div>
              <div className="card-arrow" aria-hidden="true"><FiExternalLink /></div>
            </motion.a>

            {/* Phone Card */}
            <motion.a 
              href={`tel:${phone}`}
              className="contact-card glass-panel clickable-card"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              aria-label={`Call phone number ${phone}`}
            >
              <div className="card-icon-wrapper"><FiPhone /></div>
              <div className="card-details">
                <span className="card-label">Phone</span>
                <span className="card-value">{phone}</span>
              </div>
              <div className="card-arrow" aria-hidden="true"><FiExternalLink /></div>
            </motion.a>

            {/* LinkedIn Card */}
            <motion.a 
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card glass-panel clickable-card"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              aria-label="Open LinkedIn Profile in new tab"
            >
              <div className="card-icon-wrapper"><FaLinkedinIn /></div>
              <div className="card-details">
                <span className="card-label">LinkedIn</span>
                <span className="card-value">tufan-layek-835828326</span>
              </div>
              <div className="card-arrow" aria-hidden="true"><FiExternalLink /></div>
            </motion.a>

            {/* GitHub Card */}
            <motion.a 
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card glass-panel clickable-card"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              aria-label="Open GitHub Profile in new tab"
            >
              <div className="card-icon-wrapper"><FaGithub /></div>
              <div className="card-details">
                <span className="card-label">GitHub</span>
                <span className="card-value">tl5275</span>
              </div>
              <div className="card-arrow" aria-hidden="true"><FiExternalLink /></div>
            </motion.a>

            {/* Resume Card (Preview + Download Action) */}
            <motion.div 
              className="contact-card glass-panel resume-card"
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="card-icon-wrapper"><FiFileText /></div>
              <div className="card-details resume-card-details">
                <span className="card-label">Curriculum Vitae</span>
                <div className="resume-actions">
                  <a 
                    href={resumeUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="resume-action-link"
                    aria-label="Preview resume PDF in a new tab"
                  >
                    Preview Resume <FiExternalLink size={12} style={{ marginLeft: '4px' }} />
                  </a>
                  <a 
                    href={resumeUrl} 
                    download="Tufan_Layek_Resume.pdf"
                    className="resume-action-btn"
                    aria-label="Download resume PDF"
                  >
                    <FiDownload size={12} style={{ marginRight: '4px' }} /> Download
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Location Card */}
            <motion.div 
              className="contact-card glass-panel location-card"
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="card-icon-wrapper"><FiMapPin /></div>
              <div className="card-details">
                <span className="card-label">Location</span>
                <span className="card-value">India</span>
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
}
