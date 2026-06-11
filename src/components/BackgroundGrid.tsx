import React, { useEffect, useRef, useState } from 'react';

interface Star {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
}

export const BackgroundGrid: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let stars: Star[] = [];
    const starCount = 100;
    const maxDistance = 110; // Connection distance limit

    const colors = [
      'rgba(59, 130, 246, ',  // Accent Blue
      'rgba(139, 92, 246, ',  // Accent Purple
      'rgba(6, 182, 212, ',  // Highlight Cyan
      'rgba(248, 250, 252, ', // Slate-50 Light Star
    ];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    const initStars = () => {
      stars = [];
      const w = canvas.width;
      const h = canvas.height;
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          size: Math.random() * 1.5 + 0.5,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          alpha: Math.random() * 0.5 + 0.2,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const handleMouseMove = (e: MouseEvent) => {
      // Set target mouse positions for smooth interpolation
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Smooth interpolation for mouse movement to create natural lag/parallax
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Update and Draw Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        // Drift star
        s.x += s.vx;
        s.y += s.vy;

        // Wrap around boundaries
        if (s.x < 0) s.x = w;
        if (s.x > w) s.x = 0;
        if (s.y < 0) s.y = h;
        if (s.y > h) s.y = 0;

        // Parallax offset: shift is proportional to depth/size of the star
        const offsetX = (mouse.x - w / 2) * (s.size * 0.012);
        const offsetY = (mouse.y - h / 2) * (s.size * 0.012);

        const renderX = s.x + offsetX;
        const renderY = s.y + offsetY;

        // Draw individual star
        ctx.beginPath();
        ctx.arc(renderX, renderY, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `${s.color}${s.alpha})`;
        ctx.fill();

        // Connect nearby stars with lines (constellations)
        for (let j = i + 1; j < stars.length; j++) {
          const s2 = stars[j];
          const offset2X = (mouse.x - w / 2) * (s2.size * 0.012);
          const offset2Y = (mouse.y - h / 2) * (s2.size * 0.012);
          
          const r2X = s2.x + offset2X;
          const r2Y = s2.y + offset2Y;

          const dx = renderX - r2X;
          const dy = renderY - r2Y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const opacity = (1 - dist / maxDistance) * 0.08;
            ctx.beginPath();
            ctx.moveTo(renderX, renderY);
            ctx.lineTo(r2X, r2Y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!isMounted) return null;

  return (
    <div className="fixed inset-0 w-full h-full -z-40 overflow-hidden bg-slate-950 pointer-events-none">
      {/* Interactive Space Starfield Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* Mesh Background Radial Accents */}
      <div className="absolute inset-0 mesh-bg opacity-40 mix-blend-screen" />

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Floating Ambient Cosmic Blobs */}
      <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] rounded-full bg-accent-blue/5 blur-[130px] animate-float-slow pointer-events-none" />
      <div className="absolute bottom-[30%] right-[10%] w-[550px] h-[550px] rounded-full bg-accent-purple/5 blur-[140px] animate-float-medium pointer-events-none" />
      <div className="absolute top-[60%] left-[50%] -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-accent-cyan/4 blur-[110px] animate-pulse-slow pointer-events-none" />
    </div>
  );
};
