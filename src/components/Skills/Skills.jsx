import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaCode, FaTerminal, FaMicrochip, FaTools, FaWaveSquare, FaRegCompass 
} from 'react-icons/fa';
import { FiCpu, FiLayers, FiSliders, FiActivity } from 'react-icons/fi';
import { GiProcessor, GiCircuitry } from 'react-icons/gi';
import { SiPython, SiC, SiAltiumdesigner, SiStmicroelectronics, SiArduino } from 'react-icons/si';
import { resumeData } from '../../data/resumeData';
import PortalTooltip from '../Common/PortalTooltip';
import './Skills.css';

// Map skill names to icons
const getSkillIcon = (name) => {
  switch (name) {
    case 'Verilog HDL': return <GiProcessor />;
    case 'Python': return <SiPython />;
    case 'C': return <SiC />;
    case 'RTL Design': return <GiCircuitry />;
    case 'Logic Synthesis': return <FiSliders />;
    case 'Floorplanning': return <FiLayers />;
    case 'CTS': return <FiActivity />;
    case 'PDN': return <FiCpu />;
    case 'Placement & Routing': return <FiCpu />;
    case 'STA': return <FaTerminal />;
    case 'DRC & LVS': return <FaTools />;
    case 'OpenLane2': return <GiProcessor />;
    case 'OpenROAD': return <GiProcessor />;
    case 'Yosys': return <GiProcessor />;
    case 'Magic': return <GiProcessor />;
    case 'KLayout': return <GiProcessor />;
    case 'GTKWave': return <FaWaveSquare />;
    case 'STM32CubeIDE': return <SiStmicroelectronics />;
    case 'ESP32': return <FaMicrochip />;
    case 'Arduino': return <SiArduino />;
    case 'UART': case 'SPI': case 'I2C': return <FaTerminal />;
    case 'Altium Designer': return <SiAltiumdesigner />;
    case 'EasyEDA': return <FaRegCompass />;
    case 'HFSS': case 'MATLAB': case 'LTSpice': case 'Proteus': return <FaWaveSquare />;
    default: return <FaCode />;
  }
};

// Map categories to titles and general icons
const categoryMeta = {
  programming: { title: "Languages", icon: <FaCode /> },
  asic: { title: "ASIC Physical Design", icon: <FiCpu /> },
  eda: { title: "EDA Tools", icon: <GiProcessor /> },
  embedded: { title: "Embedded Systems", icon: <FaMicrochip /> },
  pcb: { title: "PCB Design", icon: <SiAltiumdesigner /> },
  simulation: { title: "Simulation & Modeling", icon: <FaWaveSquare /> }
};

// Framer Motion variants for stagger
const listContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05
    }
  }
};

const badgeItemVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.92 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 180, damping: 14 }
  }
};

// Individual Skill badge component with Rich Tooltip
function SkillBadge({ skill }) {
  const [hovered, setHovered] = useState(false);
  const [rect, setRect] = useState(null);
  const badgeRef = useRef(null);

  const handleMouseEnter = () => {
    if (badgeRef.current) {
      setRect(badgeRef.current.getBoundingClientRect());
    }
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
  };

  return (
    <>
      <motion.div 
        ref={badgeRef}
        className="skill-badge-wrapper"
        variants={badgeItemVariants}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleMouseEnter}
        onBlur={handleMouseLeave}
        tabIndex={0}
        aria-haspopup="true"
        aria-label={`Skill details for ${skill.name}`}
        style={{ display: 'inline-block' }}
      >
        <div className="skill-badge">
          {getSkillIcon(skill.name)}
          {skill.name}
        </div>
      </motion.div>

      <AnimatePresence>
        {hovered && rect && (
          <PortalTooltip active={hovered} targetRect={rect}>
            {/* Header: Skill Name & Proficiency */}
            <div className="tooltip-header">
              <span className="tooltip-skill-name">{skill.name}</span>
              <span className="tooltip-prof-val">{skill.proficiency}</span>
            </div>

            {/* Progress bar */}
            <div className="tooltip-progress-bg">
              <div 
                className="tooltip-progress-fill" 
                style={{ width: skill.proficiency }} 
              />
            </div>

            {/* Description */}
            {skill.description && (
              <div className="tooltip-meta-section">
                <span className="tooltip-meta-label">Description</span>
                <span className="tooltip-description-text">{skill.description}</span>
              </div>
            )}

            {/* Practical Application */}
            {skill.practicalApplication && (
              <div className="tooltip-meta-section">
                <span className="tooltip-meta-label">Practical Application</span>
                <span className="tooltip-application-text">{skill.practicalApplication}</span>
              </div>
            )}

            {/* Related Projects */}
            {skill.relatedProjects && skill.relatedProjects.length > 0 && (
              <div className="tooltip-meta-section">
                <span className="tooltip-meta-label">Applied In</span>
                <div className="tooltip-projects">
                  {skill.relatedProjects.map(proj => (
                    <span key={proj} className="tooltip-project-name">{proj}</span>
                  ))}
                </div>
              </div>
            )}
          </PortalTooltip>
        )}
      </AnimatePresence>
    </>
  );
}


export default function Skills() {
  const { skills } = resumeData;
  const cardRefs = useRef([]);

  // Spotlight and Tilt effect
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
    const tiltX = ((centerY - y) / centerY) * 8;
    const tiltY = ((x - centerX) / centerX) * 8;

    card.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.01)`;
  };

  const handleMouseLeave = (index) => {
    const card = cardRefs.current[index];
    if (!card) return;
    card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  };

  return (
    <section id="skills" className="skills-section">
      <div className="section-title-container">
        <span className="section-num">02 // STACK</span>
        <h2 className="section-title">Technical Skills</h2>
      </div>

      <div className="skills-grid">
        {Object.entries(skills).map(([key, list], idx) => {
          const meta = categoryMeta[key] || { title: key, icon: <FaCode /> };
          return (
            <motion.div
              key={key}
              ref={(el) => (cardRefs.current[idx] = el)}
              className="skills-category-card glass-panel"
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseLeave={() => handleMouseLeave(idx)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="skills-category-card-content">
                <h3 className="category-title">
                  {meta.icon}
                  {meta.title}
                </h3>
                
                {/* Stagger list */}
                <motion.div 
                  className="skills-list"
                  variants={listContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {list.map((skill) => (
                    <SkillBadge key={skill.name} skill={skill} />
                  ))}
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
