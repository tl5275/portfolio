import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../../data/resumeData';
import './Education.css';

export default function Education() {
  const { education } = resumeData;

  return (
    <section id="education" className="education-section">
      <div className="section-title-container">
        <span className="section-num">05 // EDUCATION</span>
        <h2 className="section-title">Academic Qualifications</h2>
      </div>

      <div className="education-timeline">
        {/* Animated vertical timeline line */}
        <motion.div 
          className="education-timeline-line"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />

        {education.map((edu, idx) => (
          <motion.div
            key={idx}
            className="education-card-wrapper"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
          >
            {/* Timeline Dot Indicator */}
            <div className="education-timeline-dot" />

            {/* Academic Card */}
            <div className="education-card glass-panel">
              <div className="education-main">
                <span className="education-period">{edu.period}</span>
                <h3 className="education-degree">{edu.degree}</h3>
                <span className="education-institution">{edu.institution}</span>
              </div>
              <div className="education-grade">
                {edu.grade}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
