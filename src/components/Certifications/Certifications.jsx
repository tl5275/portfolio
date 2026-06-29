import React from 'react';
import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';
import { resumeData } from '../../data/resumeData';
import './Certifications.css';

export default function Certifications() {
  const { certifications } = resumeData;

  return (
    <section id="certifications" className="certifications-section">
      <div className="section-title-container">
        <span className="section-num">06 // CREDENTIALS</span>
        <h2 className="section-title">Certifications</h2>
      </div>

      <div className="certifications-grid">
        {certifications.map((cert, idx) => (
          <motion.div
            key={idx}
            className="cert-card glass-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <div className="cert-header">
              <span className="cert-badge">VERIFIED</span>
              <FiAward className="cert-icon" />
            </div>

            <div>
              <h3 className="cert-title">{cert.title}</h3>
              <span className="cert-issuer">{cert.issuer}</span>
            </div>

            <p className="cert-desc">{cert.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
