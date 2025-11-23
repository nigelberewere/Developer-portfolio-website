import React, { useEffect, useRef } from 'react';

export const TechBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);

    // Particles initialization
    const particleCount = 60;
    const particles: { x: number; y: number; z: number; phase: number }[] = [];
    
    for (let i = 0; i < particleCount; i++) {
      // Fibonacci sphere distribution for even spread
      const phi = Math.acos(1 - 2 * (i + 0.5) / particleCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      
      particles.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
        phase: Math.random() * Math.PI * 2
      });
    }

    let rotationY = 0;
    let rotationX = 0;

    const animate = () => {
      const time = Date.now() * 0.001;
      const scrollY = window.scrollY;
      
      // Clear and set background
      ctx.fillStyle = '#0f172a'; // Slate 900
      ctx.fillRect(0, 0, width, height);

      // Rotation logic based on time and scroll
      const targetRotationY = time * 0.2 + scrollY * 0.002;
      const targetRotationX = Math.sin(time * 0.5) * 0.3 + scrollY * 0.001;
      
      rotationY = targetRotationY;
      rotationX = targetRotationX;

      // Dynamic radius based on screen size
      const currentRadius = Math.min(width, height) * 0.25;

      // Project and Draw
      const projected = particles.map(p => {
        // Pulse effect to make it feel "alive"
        const pulse = 1 + 0.05 * Math.sin(time * 2 + p.phase);
        const px = p.x * currentRadius * pulse;
        const py = p.y * currentRadius * pulse;
        const pz = p.z * currentRadius * pulse;

        // Rotate Y
        const x1 = px * Math.cos(rotationY) - pz * Math.sin(rotationY);
        const z1 = pz * Math.cos(rotationY) + px * Math.sin(rotationY);

        // Rotate X
        const y2 = py * Math.cos(rotationX) - z1 * Math.sin(rotationX);
        const z2 = z1 * Math.cos(rotationX) + py * Math.sin(rotationX);

        // Projection
        const perspective = 800;
        const scale = perspective / (perspective + z2);
        
        return {
          x: width / 2 + x1 * scale,
          y: height / 2 + y2 * scale,
          z: z2,
          scale: scale,
          // Calculate generic alpha based on depth (z)
          alpha: Math.max(0.1, (z2 + currentRadius) / (2.5 * currentRadius))
        };
      });

      // Draw connections
      ctx.lineWidth = 1;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i];
          const p2 = projected[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx*dx + dy*dy);

          if (dist < 150) { // Max connection distance
            const alpha = (1 - dist / 150) * 0.6 * Math.min(p1.alpha, p2.alpha);
            if (alpha > 0) {
              ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`; // Emerald-500
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      }

      // Draw particles
      projected.forEach(p => {
        const size = 3 * p.scale;
        const alpha = 0.8 * p.alpha; 
        
        ctx.fillStyle = `rgba(52, 211, 153, ${alpha})`; // Emerald-400
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none -z-10" />;
};