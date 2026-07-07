import React, { useState, useEffect, Suspense, lazy } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';

// Components
import Loader from './components/Loader/Loader';
import CustomCursor from './components/CustomCursor/CustomCursor';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Experience from './components/Experience/Experience';
import Education from './components/Education/Education';
import Certifications from './components/Certifications/Certifications';
import Activities from './components/Activities/Activities';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import PCBBackground from './components/Background/PCBBackground';

// Lazy load heavy 3D R3F/WebGL Canvas to minimize bundle size
const Canvas3D = lazy(() => import('./components/Canvas3D/Canvas3D'));


import './App.css';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Lenis Smooth Scroll Setup
  useEffect(() => {
    if (isLoading) return;

    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1.0,
      smoothTouch: true, // Enable smooth scrolling on touchpads/mobile
      syncTouch: true,
      infinite: false,
    });

    window.lenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      window.lenis = null;
    };
  }, [isLoading]);

  // Entrance GSAP Reveal Animation
  useEffect(() => {
    if (isLoading) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    import('gsap').then(({ default: gsap }) => {
      // Reveal Navbar
      gsap.fromTo("header", 
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, ease: "power4.out", delay: 0.15 }
      );
      
      // Reveal main content section by section
      gsap.fromTo("main > section, .processor-3d-lab", 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out", stagger: 0.12, delay: 0.3 }
      );
    });
  }, [isLoading]);

  return (
    <>
      {/* Custom Double-Ring Cursor */}
      <CustomCursor />

      {/* Cinematic Startup Loader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* App Container */}
      {!isLoading && (
        <div className="app-container">
          {/* Subtle grid and noise background textures */}
          <div className="grid-overlay" />
          <div className="noise-overlay" />
          
          {/* Faint animated PCB trace circuit routing */}
          <PCBBackground />
          
          {/* Moving background glowing blobs */}
          <div className="aurora-container">
            <div className="aurora-blob blob-1" />
            <div className="aurora-blob blob-2" />
            <div className="aurora-blob blob-3" />
          </div>

          {/* Transparent sticky header */}
          <Navbar />

          {/* Main Portfolio Sections */}
          <main style={{ opacity: 1, transition: 'opacity 0.6s ease' }}>
            <Hero />
            
            {/* Interactive 3D Semiconductor Core Lab */}
            <div 
              className="processor-3d-lab glass-panel" 
              style={{
                maxWidth: '1200px',
                margin: '40px auto',
                padding: '40px',
                display: 'grid',
                gridTemplateColumns: '1fr 1.2fr',
                gap: '40px',
                alignItems: 'center',
                position: 'relative',
                zIndex: 10
              }}
            >
              <div>
                <span className="section-num" style={{ display: 'block', marginBottom: '8px' }}>
                  // INTERACTIVE CORE
                </span>
                <h3 
                  style={{ 
                    fontFamily: 'var(--font-mono)', 
                    color: '#fff', 
                    fontSize: '1.8rem', 
                    marginBottom: '16px',
                    fontWeight: 700
                  }}
                >
                  Substrate Architecture
                </h3>
                <p 
                  style={{ 
                    color: 'var(--text-secondary)', 
                    fontSize: '1rem', 
                    lineHeight: '1.6',
                    marginBottom: '20px'
                  }}
                >
                  This interactive 3D model simulates a multi-layer silicon chip package. Drag, rotate, and hover to inspect the structural die layout, surrounding wire bonds/copper pads, and integrated signal bus traces. 
                </p>
                <div style={{ display: 'flex', gap: '12px', fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>
                  <span style={{ border: '1px solid rgba(0, 242, 254, 0.2)', padding: '4px 10px', borderRadius: '100px', background: 'rgba(0, 242, 254, 0.05)' }}>
                    R3F + WebGL
                  </span>
                  <span style={{ border: '1px solid rgba(0, 242, 254, 0.2)', padding: '4px 10px', borderRadius: '100px', background: 'rgba(0, 242, 254, 0.05)' }}>
                    Drag to Rotate
                  </span>
                </div>
              </div>
              
              <div 
                className="canvas-container-3d" 
                style={{ 
                  height: '350px',
                  background: 'rgba(255, 255, 255, 0.01)',
                  border: '1px dashed rgba(255, 255, 255, 0.05)',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Suspense fallback={
                  <div style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
                    Loading Substrate 3D Module...
                  </div>
                }>
                  <Canvas3D />
                </Suspense>
              </div>

            </div>

            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Certifications />
            <Activities />
            <Contact />
          </main>

          {/* Simple elegant footer */}
          <Footer />
        </div>
      )}
    </>
  );
}
