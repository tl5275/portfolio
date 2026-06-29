import React, { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredEl, setHoveredEl] = useState(null);
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    // Disable custom cursor on touch/mobile devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    // Respect prefers-reduced-motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let ringWidth = 40;
    let ringHeight = 40;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      if (!isVisible) setIsVisible(true);

      // Instantly position the dot
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    };

    // Smooth lerp animation for the outer ring
    const render = () => {
      const ease = 0.15; // interpolation factor
      
      let targetX = mouseX;
      let targetY = mouseY;
      let targetW = 40;
      let targetH = 40;
      let targetRadius = '50%';

      if (hoveredEl) {
        targetX = hoveredEl.x;
        targetY = hoveredEl.y;
        targetW = hoveredEl.width;
        targetH = hoveredEl.height;
        targetRadius = hoveredEl.borderRadius;
      }

      ringX += (targetX - ringX) * ease;
      ringY += (targetY - ringY) * ease;
      ringWidth += (targetW - ringWidth) * ease;
      ringHeight += (targetH - ringHeight) * ease;

      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      ring.style.width = `${ringWidth}px`;
      ring.style.height = `${ringHeight}px`;
      ring.style.borderRadius = targetRadius;

      requestAnimationFrame(render);
    };
    
    const animationFrameId = requestAnimationFrame(render);

    const onMouseDown = (e) => {
      setIsClicked(true);
      const newRipple = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY
      };
      setRipples((prev) => [...prev, newRipple]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 600);
    };

    const onMouseUp = () => setIsClicked(false);
    
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    // Event delegation for magnetic snaps
    const onMouseOver = (e) => {
      const target = e.target.closest('a, button, .clickable-magnetic, .btn-primary, .btn-secondary, .social-icon-btn, .nav-link-item a');
      if (target) {
        setIsHovered(true);
        const rect = target.getBoundingClientRect();
        const computedStyle = window.getComputedStyle(target);
        
        // Target coordinates (center of the element relative to the viewport)
        setHoveredEl({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          width: rect.width + 10,
          height: rect.height + 10,
          borderRadius: computedStyle.borderRadius || '8px'
        });
      }
    };

    const onMouseOut = (e) => {
      const target = e.target.closest('a, button, .clickable-magnetic, .btn-primary, .btn-secondary, .social-icon-btn, .nav-link-item a');
      if (target) {
        const related = e.relatedTarget ? e.relatedTarget.closest('a, button, .clickable-magnetic, .btn-primary, .btn-secondary, .social-icon-btn, .nav-link-item a') : null;
        if (!related) {
          setIsHovered(false);
          setHoveredEl(null);
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    window.addEventListener('mouseover', onMouseOver);
    window.addEventListener('mouseout', onMouseOut);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      window.removeEventListener('mouseover', onMouseOver);
      window.removeEventListener('mouseout', onMouseOut);
    };
  }, [isVisible, hoveredEl]);

  const isTouchDevice = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
  if (isTouchDevice) return null;

  return (
    <>
      <div 
        className={`custom-cursor ${isHovered ? 'cursor-hovered' : ''} ${isClicked ? 'cursor-clicked' : ''}`}
        style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.2s ease-in-out' }}
      >
        <div ref={dotRef} className="cursor-dot" />
        <div ref={ringRef} className="cursor-ring" />
      </div>

      {/* Renders click ripples */}
      {ripples.map((ripple) => (
        <div 
          key={ripple.id} 
          className="cursor-ripple"
          style={{ left: `${ripple.x}px`, top: `${ripple.y}px` }}
        />
      ))}
    </>
  );
}
