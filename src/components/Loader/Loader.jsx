import React, { useEffect, useState } from 'react';
import './Loader.css';

const CHECKLIST_ITEMS = [
  { key: 'init', text: "Initializing Physical Design Flow Compiler...", type: "info" },
  { key: 'rtl', text: "RTL", type: "check" },
  { key: 'synth', text: "Logic Synthesis", type: "check" },
  { key: 'floorplan', text: "Floorplanning", type: "check" },
  { key: 'cts', text: "Clock Tree Synthesis", type: "check" },
  { key: 'routing', text: "Routing", type: "check" },
  { key: 'sta', text: "Static Timing Analysis", type: "check" },
  { key: 'drc', text: "DRC/LVS", type: "check" },
  { key: 'ready', text: "Portfolio Ready", type: "ready" }
];

export default function Loader({ onComplete }) {
  const [visibleIndices, setVisibleIndices] = useState([0]); // Initializing is visible by default

  useEffect(() => {
    // Sequentially reveal items over 2.0 seconds
    const intervalTime = 220; // 220ms * 8 steps = 1760ms
    const timers = [];

    for (let i = 1; i < CHECKLIST_ITEMS.length; i++) {
      const timer = setTimeout(() => {
        setVisibleIndices((prev) => [...prev, i]);
      }, i * intervalTime);
      timers.push(timer);
    }

    // Final complete timeout
    const finalTimer = setTimeout(() => {
      // Smoothly slide and fade out the loader overlay using GSAP
      import('gsap').then(({ default: gsap }) => {
        gsap.to(".loader-container", {
          opacity: 0,
          y: -50,
          duration: 0.6,
          ease: "power3.inOut",
          onComplete: () => {
            if (onComplete) onComplete();
          }
        });
      });
    }, CHECKLIST_ITEMS.length * intervalTime + 300);

    timers.push(finalTimer);

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [onComplete]);

  return (
    <div className="loader-container">
      <div className="loader-content-box">
        {/* Terminal Header */}
        <div className="loader-terminal-header">
          <div className="terminal-dots">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
          </div>
          <span className="terminal-title">openlane2_compiler.log</span>
        </div>

        {/* Terminal Body */}
        <div className="loader-terminal-body">
          {CHECKLIST_ITEMS.map((item, idx) => {
            const isVisible = visibleIndices.includes(idx);
            if (!isVisible) return null;

            if (item.type === 'info') {
              return (
                <div key={item.key} className="terminal-log-line info">
                  <span className="terminal-prompt">$</span> {item.text}
                </div>
              );
            }

            if (item.type === 'ready') {
              return (
                <div key={item.key} className="terminal-log-line ready">
                  <span className="terminal-prompt">&gt;&gt;</span> {item.text}...
                </div>
              );
            }

            return (
              <div key={item.key} className="terminal-log-line success">
                <span className="terminal-prompt">✓</span> {item.text} <span className="green-tick">✓</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
