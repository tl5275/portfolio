import React, { useEffect, useRef } from 'react';

export default function PCBBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Disable if prefers-reduced-motion is active
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768 || ('ontouchstart' in window);

    if (prefersReducedMotion) return;

    // Define nodes and paths for PCB routing
    // Let's create static traces that glowing pulses will travel along
    const traces = [];
    const numTraces = isMobile ? 8 : 22;

    const generateTraces = () => {
      traces.length = 0;
      for (let i = 0; i < numTraces; i++) {
        // Start point
        const startX = Math.random() * width;
        const startY = Math.random() * height;
        
        // PCB traces typically bend at 45 or 90 degrees
        const points = [{ x: startX, y: startY }];
        let currentX = startX;
        let currentY = startY;
        const segments = Math.floor(Math.random() * 3) + 2; // 2 to 4 segments

        for (let j = 0; j < segments; j++) {
          const length = Math.random() * 120 + 40;
          const direction = Math.floor(Math.random() * 4); // 0: Right, 1: Down-Right, 2: Up-Right, 3: Down
          
          if (direction === 0) {
            currentX += length;
          } else if (direction === 1) {
            currentX += length * 0.707;
            currentY += length * 0.707;
          } else if (direction === 2) {
            currentX += length * 0.707;
            currentY -= length * 0.707;
          } else {
            currentY += length;
          }

          // Ensure it stays within bounds
          if (currentX > width || currentX < 0 || currentY > height || currentY < 0) {
            break;
          }
          points.push({ x: currentX, y: currentY });
        }

        // Only add traces that have at least a bend (2 points minimum)
        if (points.length > 1) {
          traces.push({
            points,
            width: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.04 + 0.015,
            color: Math.random() > 0.5 ? '#00f2fe' : '#7f00ff',
            pulsePos: 0,
            pulseSpeed: Math.random() * 0.005 + 0.002,
          });
        }
      }
    };

    generateTraces();

    const drawTrace = (trace) => {
      ctx.beginPath();
      ctx.moveTo(trace.points[0].x, trace.points[0].y);
      for (let i = 1; i < trace.points.length; i++) {
        ctx.lineTo(trace.points[i].x, trace.points[i].y);
      }
      ctx.strokeStyle = trace.color;
      ctx.globalAlpha = trace.opacity;
      ctx.lineWidth = trace.width;
      ctx.stroke();

      // Draw junction circles at start and end
      ctx.beginPath();
      ctx.arc(trace.points[0].x, trace.points[0].y, trace.width * 2, 0, Math.PI * 2);
      ctx.arc(trace.points[trace.points.length - 1].x, trace.points[trace.points.length - 1].y, trace.width * 2, 0, Math.PI * 2);
      ctx.fillStyle = trace.color;
      ctx.fill();
    };

    const drawPulse = (trace) => {
      // Find position of the pulse along the multi-segmented trace path
      const points = trace.points;
      const totalSegments = points.length - 1;
      
      // Calculate total length of trace
      const segmentLengths = [];
      let totalLength = 0;
      for (let i = 0; i < totalSegments; i++) {
        const dx = points[i + 1].x - points[i].x;
        const dy = points[i + 1].y - points[i].y;
        const len = Math.sqrt(dx * dx + dy * dy);
        segmentLengths.push(len);
        totalLength += len;
      }

      // Find current point based on pulsePos (value between 0 and 1)
      const currentDistance = trace.pulsePos * totalLength;
      
      let traveled = 0;
      let currentSeg = 0;
      while (currentSeg < totalSegments && traveled + segmentLengths[currentSeg] < currentDistance) {
        traveled += segmentLengths[currentSeg];
        currentSeg++;
      }

      if (currentSeg >= totalSegments) {
        trace.pulsePos = 0; // Reset pulse
        return;
      }

      const segmentPercent = (currentDistance - traveled) / segmentLengths[currentSeg];
      const p1 = points[currentSeg];
      const p2 = points[currentSeg + 1];

      const x = p1.x + (p2.x - p1.x) * segmentPercent;
      const y = p1.y + (p2.y - p1.y) * segmentPercent;

      // Draw pulse glow
      const radialGlow = ctx.createRadialGradient(x, y, 1, x, y, 6);
      radialGlow.addColorStop(0, '#ffffff');
      radialGlow.addColorStop(0.3, trace.color);
      radialGlow.addColorStop(1, 'transparent');

      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fillStyle = radialGlow;
      ctx.globalAlpha = 0.4;
      ctx.fill();

      // Draw pulse core
      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = 0.8;
      ctx.fill();

      // Update position
      trace.pulsePos += trace.pulseSpeed;
      if (trace.pulsePos >= 1) {
        trace.pulsePos = 0;
      }
    };

    // Main animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Render all traces and pulses
      for (let i = 0; i < traces.length; i++) {
        drawTrace(traces[i]);
        if (!isMobile) {
          drawPulse(traces[i]);
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      generateTraces();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1, // overlay on top of aurora/grid but behind text/cards
      }}
    />
  );
}
