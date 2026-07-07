import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiArrowRight, FiCpu, FiGitBranch, FiSliders } from 'react-icons/fi';
import Magnetic from '../Common/Magnetic';

const FLOW_STEPS = [
  { label: 'RTL', desc: 'Structural Verilog Core' },
  { label: 'Logic Synthesis', desc: 'Gate Netlist (Yosys)' },
  { label: 'Floorplanning', desc: 'Core Die & Power Ring' },
  { label: 'Placement', desc: 'Standard Cell Alignment' },
  { label: 'CTS', desc: 'Clock Tree Synthesis' },
  { label: 'Routing', desc: 'Signal Interconnects' },
  { label: 'STA', desc: 'Timing Signoff (OpenSTA)' },
  { label: 'DRC', desc: 'Physical Design Rules' },
  { label: 'LVS', desc: 'Netlist Equivalency' },
  { label: 'GDSII', desc: 'Manufacturing Layout' }
];

export default function FeaturedProject({ project, onViewDetails }) {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  // Detect when the featured project is visible in the viewport
  const isInView = useInView(containerRef, { once: false, amount: 0.25 });

  // Auto-play the pipeline animation step-by-step when visible
  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % FLOW_STEPS.length);
    }, 2200);

    return () => clearInterval(interval);
  }, [isInView]);

  if (!project) return null;

  return (
    <div 
      ref={containerRef} 
      className="featured-project-card glass-panel"
      style={{
        marginBottom: '40px',
        border: '1px solid rgba(0, 114, 255, 0.15)',
        boxShadow: '0 20px 40px rgba(0, 72, 255, 0.1)'
      }}
    >
      {/* Featured Badge */}
      <div className="featured-badge">
        <FiCpu /> FEATURED WORK // 32-BIT PIPELINED PROCESSOR
      </div>

      <div className="featured-project-layout">
        {/* Left Side: Project details */}
        <div className="featured-details-col">
          <span className="featured-period">{project.period}</span>
          <h3 className="featured-title">{project.title}</h3>
          <p className="featured-desc">{project.overview || project.description}</p>
          
          <div className="featured-metrics-grid">
            <div className="metric-box">
              <span className="metric-val">68%</span>
              <span className="metric-lbl">Cell Density</span>
            </div>
            <div className="metric-box">
              <span className="metric-val">0</span>
              <span className="metric-lbl">Timing Slack Violations</span>
            </div>
            <div className="metric-box">
              <span className="metric-val">5 Stage</span>
              <span className="metric-lbl">ALU Pipeline</span>
            </div>
          </div>

          <div className="project-tools" style={{ margin: '24px 0' }}>
            {project.tools.map((tool) => (
              <span key={tool} className="tool-badge">{tool}</span>
            ))}
          </div>

          <Magnetic strength={0.2}>
            <button 
              className="btn-primary clickable-magnetic"
              onClick={onViewDetails}
              style={{ padding: '12px 28px' }}
              aria-label="View processor exploration details"
            >
              Explore Project <FiArrowRight />
            </button>
          </Magnetic>

        </div>

        {/* Right Side: OpenLane Visualizer & Chip Illustration */}
        <div className="featured-visualizer-col">
          {/* Animated Chip Frame */}
          <div className="chip-illust-container">
            <div className="silicon-wafer">
              <motion.div 
                className="chip-core"
                animate={{
                  boxShadow: activeStep === 9 
                    ? "0 0 25px var(--accent-cyan)" 
                    : "0 0 10px rgba(0, 242, 254, 0.2)",
                  borderColor: activeStep === 9 ? "var(--accent-cyan)" : "rgba(255,255,255,0.1)"
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="core-grid">
                  <div className={`core-block alu ${activeStep >= 1 ? 'active' : ''}`}><FiCpu /><span>ALU</span></div>
                  <div className={`core-block rf ${activeStep >= 0 ? 'active' : ''}`}><FiGitBranch /><span>REG</span></div>
                  <div className={`core-block ctrl ${activeStep >= 3 ? 'active' : ''}`}><FiSliders /><span>CTRL</span></div>
                  <div className={`core-block mem ${activeStep >= 5 ? 'active' : ''}`}><FiCpu /><span>MEM</span></div>
                </div>
              </motion.div>
              {/* Outer wafer pads */}
              <div className="wafer-wirebonds">
                <div className="bond-wire w-top" />
                <div className="bond-wire w-right" />
                <div className="bond-wire w-bottom" />
                <div className="bond-wire w-left" />
              </div>
            </div>
          </div>

          {/* OpenLane Flow Visualizer steps */}
          <div className="openlane-flow-container">
            <h4 className="flow-title">OpenLane ASIC Synthesis Flow</h4>
            <div className="flow-steps">
              {FLOW_STEPS.map((step, idx) => {
                const isActive = idx === activeStep;
                const isPassed = idx < activeStep;
                return (
                  <div 
                    key={step.label} 
                    className={`flow-step-node ${isActive ? 'active' : ''} ${isPassed ? 'passed' : ''}`}
                  >
                    <div className="flow-step-dot">
                      {isPassed ? '✓' : idx + 1}
                    </div>
                    <div className="flow-step-label-group">
                      <span className="flow-step-name">{step.label}</span>
                      <span className="flow-step-desc">{step.desc}</span>
                    </div>
                    {idx < FLOW_STEPS.length - 1 && (
                      <div className="flow-step-connector">
                        <motion.div 
                          className="flow-connector-fill" 
                          animate={{
                            height: isPassed ? '100%' : '0%'
                          }}
                          transition={{ duration: 0.2 }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

