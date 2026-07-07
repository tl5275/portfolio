import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiX, FiCpu, FiSliders, FiShield, FiCheckCircle, FiFileText } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';

export default function ProjectPreviewModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');

  if (!project) return null;

  const tabContent = {
    overview: (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="modal-tab-pane"
      >
        <div className="modal-pane-section">
          <h4 className="pane-section-title"><FiCpu /> Executive Overview</h4>
          <p className="pane-text">{project.overview || project.description}</p>
        </div>
        <div className="modal-pane-section" style={{ marginTop: '24px' }}>
          <h4 className="pane-section-title"><FiSliders /> Design Objectives & Metrics</h4>
          <p className="pane-text">{project.objectives || 'To implement high-performance parameters, satisfy strict logic boundaries, and verify hardware performance.'}</p>
        </div>
      </motion.div>
    ),
    architecture: (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="modal-tab-pane"
      >
        <h4 className="pane-section-title"><FiSliders /> RTL Block-Level Architecture</h4>
        <div className="architecture-flow-list">
          {project.architecture ? (
            project.architecture.map((step, idx) => (
              <div key={idx} className="architecture-flow-item">
                <div className="flow-step-number">0{idx + 1}</div>
                <div className="flow-step-text">
                  <strong>{step.split(' - ')[0]}</strong>
                  <span>{step.split(' - ')[1] || ''}</span>
                </div>
              </div>
            ))
          ) : (
            project.details.map((detail, idx) => (
              <div key={idx} className="architecture-flow-item">
                <div className="flow-step-number">0{idx + 1}</div>
                <div className="flow-step-text">
                  <span>{detail}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </motion.div>
    ),
    challenges: (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="modal-tab-pane"
      >
        <div className="modal-pane-section">
          <h4 className="pane-section-title" style={{ color: 'var(--accent-purple)' }}><FiShield /> Engineering Challenges</h4>
          <p className="pane-text">{project.challenges || 'Managing cell density, avoiding clock trees skew, and resolving critical paths during clock network routing.'}</p>
        </div>
        <div className="modal-pane-section" style={{ marginTop: '24px' }}>
          <h4 className="pane-section-title" style={{ color: 'var(--accent-cyan)' }}><FiCheckCircle /> Design Achievements</h4>
          <p className="pane-text">{project.achievements || 'Successful routing clearance, minimal area footprint, and timing margin sign-off.'}</p>
        </div>
      </motion.div>
    )
  };

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-content-card glass-panel premium-modal"
        initial={{ scale: 0.9, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 40 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 0 50px rgba(0, 114, 255, 0.15)',
        }}
      >
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <FiX size={20} />
        </button>

        <div className="modal-header">
          <span className="modal-category">{project.category}</span>
          <h3 className="modal-title">{project.title}</h3>
          <span className="modal-period">{project.period}</span>
        </div>

        {/* Tab Headers */}
        <div className="modal-tabs">
          <button
            className={`modal-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            System Overview
          </button>
          <button
            className={`modal-tab-btn ${activeTab === 'architecture' ? 'active' : ''}`}
            onClick={() => setActiveTab('architecture')}
          >
            Architecture
          </button>
          <button
            className={`modal-tab-btn ${activeTab === 'challenges' ? 'active' : ''}`}
            onClick={() => setActiveTab('challenges')}
          >
            Challenges & Achievements
          </button>
        </div>

        {/* Tab Pane */}
        <div className="modal-tab-content-area">
          {tabContent[activeTab]}
        </div>

        {/* Tech tags & Links */}
        <div className="modal-tools-section" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <h4 className="modal-details-title" style={{ marginTop: 0 }}>Technology Stack</h4>
            <div className="project-tools">
              {project.tools.map((tool) => (
                <span key={tool} className="tool-badge" style={{ padding: '6px 14px', fontSize: '0.8rem' }}>
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {project.links && (
            <div>
              <h4 className="modal-details-title" style={{ marginTop: 0 }}>Project Resources</h4>
              <div className="project-links-row" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '8px' }}>
                {project.links.github && (
                  <a 
                    href={project.links.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="project-link-btn"
                    aria-label={`Open GitHub repository for ${project.title}`}
                  >
                    <FaGithub /> GitHub Repository
                  </a>
                )}
                {project.links.architecture && (
                  <a 
                    href={project.links.architecture} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="project-link-btn"
                    aria-label={`Open architecture details for ${project.title}`}
                  >
                    <FiCpu /> Architecture Diagram
                  </a>
                )}
                {project.links.documentation && (
                  <a 
                    href={project.links.documentation} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="project-link-btn"
                    aria-label={`Open documentation for ${project.title}`}
                  >
                    <FiFileText /> Project Documentation
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

      </motion.div>
    </motion.div>
  );
}
