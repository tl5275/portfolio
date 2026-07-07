import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { resumeData } from '../../data/resumeData';
import FeaturedProject from './FeaturedProject';
import ProjectPreviewModal from './ProjectPreviewModal';
import Magnetic from '../Common/Magnetic';
import './Projects.css';

export default function Projects() {
  const { projects } = resumeData;
  const [activeModal, setActiveModal] = useState(null);
  const cardRefs = useRef([]);

  // Extract featured project and secondary projects
  const featuredProject = projects.find(p => p.id === 'riscv-processor');
  const otherProjects = projects.filter(p => p.id !== 'riscv-processor');

  // Spotlight & Tilt Handlers for secondary cards
  const handleMouseMove = (e, index) => {
    const card = cardRefs.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Smooth tilt angles (-6 to 6 deg for elegance)
    const tiltX = ((centerY - y) / centerY) * 6;
    const tiltY = ((x - centerX) / centerX) * 6;

    card.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-8px)`;
  };

  const handleMouseLeave = (index) => {
    const card = cardRefs.current[index];
    if (!card) return;
    card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0)';
  };

  const handleKeyDown = (e, project) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveModal(project);
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="section-title-container">
        <span className="section-num">03 // INNOVATIONS</span>
        <h2 className="section-title">Key Projects</h2>
      </div>

      {/* Featured Project Showcase */}
      {featuredProject && (
        <FeaturedProject 
          project={featuredProject} 
          onViewDetails={() => setActiveModal(featuredProject)}
        />
      )}

      {/* Grid of Other Projects */}
      <div className="projects-grid">
        {otherProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            ref={(el) => (cardRefs.current[idx] = el)}
            className="project-card glass-panel"
            onMouseMove={(e) => handleMouseMove(e, idx)}
            onMouseLeave={() => handleMouseLeave(idx)}
            onClick={() => setActiveModal(project)}
            onKeyDown={(e) => handleKeyDown(e, project)}
            tabIndex={0}
            role="button"
            aria-haspopup="dialog"
            aria-label={`Open details for ${project.title}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            {/* Subtle Shine Reflection Sweep */}
            <div className="card-shine-sweep" />

            <div className="project-card-header">
              <span className="project-period">{project.period}</span>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-summary">{project.description}</p>
            </div>

            <div className="project-footer">
              <div className="project-tools">
                {project.tools.slice(0, 4).map((tool) => (
                  <span key={tool} className="tool-badge">{tool}</span>
                ))}
                {project.tools.length > 4 && (
                  <span className="tool-badge">+{project.tools.length - 4} more</span>
                )}
              </div>
              
              <div className="project-btn-group">
                <Magnetic strength={0.15}>
                  <span className="project-more-btn clickable-magnetic">
                    Explore Project
                    <FiArrowRight />
                  </span>
                </Magnetic>
              </div>
            </div>
          </motion.div>
        ))}
      </div>



      {/* Expandable Project Details Premium Modal */}
      <AnimatePresence>
        {activeModal && (
          <ProjectPreviewModal 
            project={activeModal} 
            onClose={() => setActiveModal(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
