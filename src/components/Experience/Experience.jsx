import React from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '../../data/resumeData';
import './Experience.css';

export default function Experience() {
  const { experience } = resumeData;

  return (
    <section id="experience" className="experience-section">
      <div className="section-title-container">
        <span className="section-num">04 // HISTORY</span>
        <h2 className="section-title">Professional Experience</h2>
      </div>

      <div className="experience-timeline">
        {/* Animated vertical timeline line */}
        <motion.div 
          className="experience-timeline-line"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />

        {experience.map((exp, idx) => (
          <motion.div
            key={idx}
            className="experience-card-wrapper"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
          >
            {/* Timeline Dot Indicator */}
            <div className="experience-timeline-dot" />

            {/* Experience Card */}
            <div className="experience-card glass-panel">
              <div className="experience-header">
                <div className="experience-role-info">
                  <h3 className="experience-role">{exp.role}</h3>
                  <span className="experience-company">{exp.company}</span>
                </div>
                <span className="experience-period">{exp.period}</span>
              </div>

              <ul className="experience-details">
                {exp.details.map((detail, dIdx) => (
                  <li key={dIdx} className="experience-detail-item">
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
