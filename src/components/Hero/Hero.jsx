import React, { useState, useEffect, useRef } from 'react';
import { FaGithub, FaLinkedinIn, FaRegEnvelope } from 'react-icons/fa';
import { FiDownload, FiBriefcase } from 'react-icons/fi';
import { resumeData } from '../../data/resumeData';
import Magnetic from '../Common/Magnetic';
import './Hero.css';

const PHRASES = [
  "Designing RISC-V Processors",
  "Digital IC Design",
  "ASIC Physical Design",
  "RTL Development",
  "Embedded Systems",
  "PCB Design",
  "RF & Microwave Engineering"
];

export default function Hero() {
  const { name, subtitle, github, linkedin, email, resumeUrl } = resumeData.personalInfo;
  
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [speed, setSpeed] = useState(250);

  const cardRef = useRef(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  // Word-by-word typing effect loop
  useEffect(() => {
    let timer;
    const currentPhrase = PHRASES[phraseIdx];
    const words = currentPhrase.split(" ");
    
    if (!isDeleting) {
      timer = setTimeout(() => {
        const nextWordCount = wordCount + 1;
        setWordCount(nextWordCount);
        setDisplayedText(words.slice(0, nextWordCount).join(" "));
        setSpeed(200); // Speed to add next word
        
        if (nextWordCount === words.length) {
          timer = setTimeout(() => {
            setIsDeleting(true);
            setSpeed(120); // Speed to delete word
          }, 1800); // Pause on full phrase
        }
      }, speed);
    } else {
      timer = setTimeout(() => {
        const nextWordCount = wordCount - 1;
        setWordCount(nextWordCount);
        setDisplayedText(words.slice(0, nextWordCount).join(" "));
        
        if (nextWordCount === 0) {
          setIsDeleting(false);
          setPhraseIdx((prev) => (prev + 1) % PHRASES.length);
          setSpeed(350); // Pause before next phrase
        }
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [wordCount, isDeleting, phraseIdx, speed]);

  // Profile Card 3D tilt & parallax interaction
  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const tiltX = ((centerY - y) / centerY) * 12;
    const tiltY = ((x - centerX) / centerX) * 12;
    
    card.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;

    // Calculate background parallax offset (-18px to 18px)
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setParallax({
      x: (dx / window.innerWidth) * 25,
      y: (dy / window.innerHeight) * 25
    });
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
    setParallax({ x: 0, y: 0 });
  };

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    if (window.lenis) {
      window.lenis.scrollTo('#projects');
    } else {
      const target = document.querySelector("#projects");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="hero-section">
      {/* Left side: Heading content */}
      <div className="hero-left">
        <span className="hero-subtitle">{subtitle}</span>
        <h1 className="hero-name">{name}</h1>
        
        <div className="hero-typing-container">
          <span className="hero-typing-text">{displayedText}</span>
        </div>

        <div className="hero-buttons">
          <Magnetic strength={0.25}>
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary clickable-magnetic">
              <FiDownload size={18} />
              Download Resume
            </a>
          </Magnetic>
          <Magnetic strength={0.25}>
            <a href="#projects" onClick={handleScrollToProjects} className="btn-secondary clickable-magnetic">
              <FiBriefcase size={18} />
              View Projects
            </a>
          </Magnetic>
        </div>

        <div className="hero-socials">
          <Magnetic strength={0.4}>
            <a href={github} target="_blank" rel="noopener noreferrer" className="social-icon-btn clickable-magnetic" title="GitHub">
              <FaGithub />
            </a>
          </Magnetic>
          <Magnetic strength={0.4}>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="social-icon-btn clickable-magnetic" title="LinkedIn">
              <FaLinkedinIn />
            </a>
          </Magnetic>
          <Magnetic strength={0.4}>
            <a href={`mailto:${email}`} className="social-icon-btn clickable-magnetic" title="Contact Email">
              <FaRegEnvelope />
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Right side: Glowing interactive profile */}
      <div className="hero-right">
        <div className="profile-card-container">
          {/* Animated decorative rings with Parallax shift */}
          <div 
            className="glow-ring ring-1" 
            style={{ transform: `translate(${parallax.x * 0.4}px, ${parallax.y * 0.4}px) rotate(45deg)` }}
          />
          <div 
            className="glow-ring ring-2" 
            style={{ transform: `translate(${parallax.x * -0.3}px, ${parallax.y * -0.3}px) rotate(120deg)` }}
          />
          <div 
            className="glow-ring ring-3" 
            style={{ transform: `translate(${parallax.x * 0.2}px, ${parallax.y * 0.2}px) rotate(-60deg)` }}
          />
          <div 
            className="profile-ambient-glow" 
            style={{ transform: `translate(${parallax.x * -0.6}px, ${parallax.y * -0.6}px)` }}
          />

          {/* 3D Tilt Profile Card */}
          <div 
            ref={cardRef} 
            className="profile-card"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img src="/dp_new.png" alt="Tufan Layek" />
          </div>
        </div>
      </div>
    </section>
  );
}
