import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { motion } from 'framer-motion';

export default function PortalTooltip({ active, targetRect, children }) {
  const [coords, setCoords] = useState({ top: 0, left: 0, arrowX: '50%', isBelow: false });
  const [portalNode, setPortalNode] = useState(null);

  useEffect(() => {
    let node = document.getElementById('portal-root');
    if (!node) {
      node = document.createElement('div');
      node.id = 'portal-root';
      document.body.appendChild(node);
    }
    setPortalNode(node);
  }, []);

  useEffect(() => {
    if (!active || !targetRect) return;

    const updatePosition = () => {
      const tooltipWidth = 280; 
      const tooltipHeight = 190; 
      const gap = 12; 
      const navbarHeight = 85; 

      // Center horizontally relative to target
      let left = targetRect.left + targetRect.width / 2 - tooltipWidth / 2 + window.scrollX;
      
      // Position above target
      let top = targetRect.top - tooltipHeight + window.scrollY;
      let isBelow = false;

      // Viewport safety check
      const viewportTop = targetRect.top - tooltipHeight - gap;
      if (viewportTop < navbarHeight) {
        top = targetRect.bottom + window.scrollY + gap;
        isBelow = true;
      } else {
        top = targetRect.top - tooltipHeight - gap + window.scrollY;
      }

      // Bound horizontally to viewport edge
      const padding = 16;
      const rightEdge = window.innerWidth - tooltipWidth - padding;
      const leftEdge = padding;

      let adjustedLeft = left;
      if (adjustedLeft < leftEdge) {
        adjustedLeft = leftEdge;
      } else if (adjustedLeft > rightEdge) {
        adjustedLeft = rightEdge;
      }

      // Compute relative arrow offset to point directly at target center
      const offset = left - adjustedLeft;
      const arrowX = `calc(50% + ${offset}px)`;

      setCoords({ top, left: adjustedLeft, arrowX, isBelow });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [active, targetRect]);

  if (!portalNode || !active) return null;

  return ReactDOM.createPortal(
    <motion.div
      className="portal-tooltip glass-panel"
      style={{
        position: 'absolute',
        top: coords.top,
        left: coords.left,
        width: '280px',
        zIndex: 99999,
        pointerEvents: 'none'
      }}
      initial={{ opacity: 0, scale: 0.96, y: coords.isBelow ? -8 : 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: coords.isBelow ? -6 : 6 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
    >
      {children}
      <div 
        className={`tooltip-arrow ${coords.isBelow ? 'arrow-top' : 'arrow-bottom'}`}
        style={{ left: coords.arrowX }}
      />
    </motion.div>,
    portalNode
  );
}
