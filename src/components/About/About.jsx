import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { resumeData } from '../../data/resumeData';
import './About.css';

// Subcomponent: Premium Animated Counter with Easing
function Counter({ targetValue, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  const numericTarget = parseFloat(targetValue);
  const isDecimal = targetValue.toString().includes(".");

  useEffect(() => {
    if (!isInView) return;
    
    let startTimestamp = null;
    const duration = 2200; // 2.2 seconds

    // Cubic Ease-Out Easing Function
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      
      const easedProgress = easeOutCubic(progress);
      const currentVal = easedProgress * numericTarget;
      
      setCount(isDecimal ? currentVal.toFixed(1) : Math.floor(currentVal));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [isInView, numericTarget, isDecimal]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function About() {
  const { objective } = resumeData.personalInfo;
  
  const timelineMilestones = [
    {
      year: "June 2026",
      heading: "RISC-V Pipelined Processor Core",
      desc: "Began RTL design of custom 5-stage pipelined 32-bit CPU and ran physical synthesis through Sky130 OpenLane2."
    },
    {
      year: "May 2026",
      heading: "Prosthetic EMG Control PCB",
      desc: "Designed and routed a custom ESP32-WROOM-32 board with EMG biosensors and integrated motor driver circuits."
    },
    {
      year: "Jan 2026",
      heading: "Radar DSP Pipeline & CNN",
      desc: "Engineered FMCW Ground Surveillance Radar signal processing pipeline with CNN target recognition in Python."
    },
    {
      year: "Sep 2025",
      heading: "Associate Team Lead, Hyperloopin",
      desc: "Appointed to lead Embedded Electronics division, designing sensor acquisition, telemetry cards, and BMS systems."
    },
    {
      year: "Apr 2025",
      heading: "Flexible 2.4 GHz Monopole Antenna",
      desc: "Completed FEM simulation using HFSS and fabricated flexible prototype validating performance on Vector Network Analyzer."
    },
    {
      year: "Oct 2024",
      heading: "SRM Automation Club Engineer",
      desc: "Joined robotics core, routing custom actuator PCBs and writing firmware for UART/SPI/I2C sensor buses."
    },
    {
      year: "Aug 2024",
      heading: "B.Tech in ECE Matriculation",
      desc: "Started Bachelor of Technology in Electronics & Communication Engineering at SRM Institute of Science and Technology."
    }
  ];

  return (
    <section id="about" className="about-section">
      {/* Left side: objective and stats */}
      <div className="about-left">
        <div className="section-title-container">
          <span className="section-num">01 // PROFILE</span>
          <h2 className="section-title">Career Objective</h2>
        </div>
        
        <p className="about-objective">
          {objective}
        </p>
        
        <div className="stats-grid">
          <div className="stat-card glass-panel">
            <span className="stat-number">
              <Counter targetValue="9.6" />
            </span>
            <span className="stat-label">B.Tech CGPA</span>
          </div>
          <div className="stat-card glass-panel">
            <span className="stat-number">
              <Counter targetValue="4" suffix="+" />
            </span>
            <span className="stat-label">Core Projects</span>
          </div>
          <div className="stat-card glass-panel">
            <span className="stat-number">
              <Counter targetValue="25" suffix="+" />
            </span>
            <span className="stat-label">EDA & Dev Tools</span>
          </div>
          <div className="stat-card glass-panel">
            <span className="stat-number">
              <Counter targetValue="2" suffix="+" />
            </span>
            <span className="stat-label">Years Experience</span>
          </div>
        </div>
      </div>

      {/* Right side: journey timeline */}
      <div className="about-right">
        <h3 className="timeline-title">Engineering Journey</h3>
        
        <div className="journey-timeline">
          {/* Scroll-animated vertical line */}
          <motion.div 
            className="journey-line"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {timelineMilestones.map((milestone, idx) => (
            <motion.div 
              key={idx} 
              className={`journey-node ${idx === 0 ? 'is-current' : ''}`}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="journey-dot" />
              <div className="journey-content">
                <span className="journey-year">{milestone.year}</span>
                <span className="journey-heading">{milestone.heading}</span>
                <p className="journey-desc">{milestone.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
