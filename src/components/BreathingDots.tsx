import React, { useEffect, useRef } from 'react';

interface Dot {
  x: number;
  y: number;
  originX: number;
  originY: number;
  baseR: number;
  baseAngle: number;
  size: number;
  color: string;
  phase: number;
  distortionFactor: number;
}

export const BreathingDots: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let dots: Dot[] = [];
    let time = 0;
    
    let centerX = window.innerWidth / 2;
    let centerY = window.innerHeight / 2;
    mouseRef.current.targetX = centerX;
    mouseRef.current.targetY = centerY;
    mouseRef.current.x = centerX;
    mouseRef.current.y = centerY;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initDots();
    };

    const initDots = () => {
      dots = [];
      const numDots = 400; // Increased to 400 as requested
      const maxRadius = Math.min(canvas.width, canvas.height) * 0.45; // Increased size
      
      for (let i = 0; i < numDots; i++) {
        // Truly random placement within a circular area - no spiral or grid patterns
        const angle = Math.random() * Math.PI * 2;
        // Make it hollow at the center by adding a minimum radius
        const r = (0.3 + 0.7 * Math.sqrt(Math.random())) * maxRadius;
        
        const ox = Math.cos(angle) * r;
        const oy = Math.sin(angle) * r;

        const distFromCenter = r / maxRadius;
        
        // Bioluminescent Liquid Palette: Deep Cyans, Electric Blues, and soft Violets
        const hue = 180 + Math.random() * 110; 
        const saturation = 70 + Math.random() * 30;
        const lightness = 35 + Math.random() * 40;
        const alpha = 0.06 + (1 - distFromCenter) * 0.6;

        dots.push({
          x: centerX + ox,
          y: centerY + oy,
          originX: ox,
          originY: oy,
          baseR: r,
          baseAngle: angle,
          size: 0.6 + Math.random() * 2.4, // Smaller base size
          color: `hsla(${hue}, ${saturation}%, ${lightness}%, ${alpha})`,
          phase: Math.random() * Math.PI * 2,
          distortionFactor: 0.5 + Math.random() * 1.5,
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };

    const animate = () => {
      time += 0.016;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Smooth mouse following with mass/inertia
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.045;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.045;
      
      centerX = mouseRef.current.x;
      centerY = mouseRef.current.y;

      // Liquid "splat" pulse
      const pulse = Math.sin(time * 1.4);
      // Snappy expansion, slow viscous contraction
      const splatIntensity = pulse > 0 ? Math.pow(pulse, 0.5) : pulse * 0.25;

      dots.forEach((dot) => {
        // Multi-layered noise for irregular, liquid-like protrusions
        const noise = 
          Math.sin(dot.baseAngle * 3 + time * 0.7) * 0.3 + 
          Math.sin(dot.baseAngle * 11 - time * 0.4) * 0.15 +
          Math.sin(dot.baseAngle * 2 + time * 1.6) * 0.25;
        
        // The "Splat" logic: 
        // 1. Outer dots expand much more aggressively than inner ones (pow(dist, 1.8))
        // 2. Protrusions are randomized by the noise factor
        const distFactor = dot.baseR / (Math.min(canvas.width, canvas.height) * 0.45);
        const expansion = 1 + splatIntensity * (0.15 + noise * Math.pow(distFactor, 1.8) * 2.5);
        
        // Target position with splat distortion
        const tx = centerX + Math.cos(dot.baseAngle) * dot.baseR * expansion;
        const ty = centerY + Math.sin(dot.baseAngle) * dot.baseR * expansion;
        
        // Fluid transition to target
        dot.x += (tx - dot.x) * 0.09;
        dot.y += (ty - dot.y) * 0.09;

        // Organic micro-jitter
        dot.x += Math.sin(time * 2.8 + dot.phase) * 0.4;
        dot.y += Math.cos(time * 2.8 + dot.phase) * 0.4;

        // Draw elongated dot (capsule/ellipse) oriented radially
        ctx.save();
        ctx.translate(dot.x, dot.y);
        
        // Add a slight organic rotation offset based on noise and distortion
        const rotationOffset = noise * 0.15 * Math.max(0, splatIntensity);
        ctx.rotate(dot.baseAngle + rotationOffset);
        
        ctx.beginPath();
        const currentSize = dot.size * (0.8 + Math.max(0, splatIntensity) * 0.7);
        
        // Transition from circle to rounded square based on pulse intensity
        const transition = Math.max(0, splatIntensity);
        
        // Dimensions: start as circle (W=H), stretch radially
        // Nuanced variation: use distortionFactor and noise to vary the stretch
        const stretch = transition * 1.2 * dot.distortionFactor;
        const rectW = currentSize * 2 * (1 + stretch);
        
        // Distort the height slightly with noise for a less predictable "square"
        const heightWobble = 1 + noise * 0.2 * transition;
        const rectH = currentSize * 2 * heightWobble;
        
        // Corner radius: starts at currentSize (circle), reduces to make it "square-ish"
        // Vary the sharpness based on distortionFactor
        const sharpness = 0.65 + (dot.distortionFactor - 1) * 0.2;
        const cornerRadius = currentSize * (1 - transition * Math.min(0.9, sharpness));
        
        ctx.roundRect(-rectW / 2, -rectH / 2, rectW, rectH, cornerRadius);
        
        // Bioluminescent glow during the peak of the splat
        if (splatIntensity > 0.35) {
          ctx.shadowBlur = 18 * splatIntensity;
          ctx.shadowColor = dot.color;
        } else {
          ctx.shadowBlur = 0;
        }
        
        ctx.fillStyle = dot.color;
        ctx.fill();
        ctx.restore();
      });

      // Subtle membrane connections for the organism feel
      ctx.lineWidth = 0.4;
      for (let i = 0; i < dots.length; i += 5) {
        for (let j = i + 1; j < i + 18 && j < dots.length; j++) {
          const d1 = dots[i];
          const d2 = dots[j];
          const distSq = (d1.x - d2.x) ** 2 + (d1.y - d2.y) ** 2;
          
          if (distSq < 4000) {
            const alpha = (1 - Math.sqrt(distSq) / 63) * 0.05;
            ctx.strokeStyle = `rgba(130, 240, 255, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(d1.x, d1.y);
            ctx.lineTo(d2.x, d2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 bg-white"
      style={{ filter: 'blur(0.1px)' }}
    />
  );
};
