import { useEffect, useRef } from 'react';

export function TopographicCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let mouseX = 0.5;
    let mouseY = 0.35;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX / Math.max(width, 1);
      mouseY = e.clientY / Math.max(height, 1);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });

    let t = 0;
    const draw = () => {
      t += 0.004;
      ctx.clearRect(0, 0, width, height);

      // Subtle animated topographic contour rings centered near right-top
      const cx = width * (0.72 + (mouseX - 0.5) * 0.04);
      const cy = height * (0.42 + (mouseY - 0.5) * 0.04);

      for (let ring = 1; ring <= 9; ring++) {
        const baseR = ring * 68;
        ctx.beginPath();
        const steps = 96;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2;
          const wobble =
            Math.sin(a * 3 + t + ring * 0.5) * 18 +
            Math.cos(a * 2 - t * 0.8 + ring * 0.3) * 12;
          const r = baseR + wobble;
          const x = cx + Math.cos(a) * r * 1.25;
          const y = cy + Math.sin(a) * r * 0.82;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle =
          ring % 3 === 0
            ? 'rgba(200, 90, 50, 0.085)'
            : 'rgba(13, 110, 79, 0.085)';
        ctx.lineWidth = ring % 3 === 0 ? 1.25 : 0.9;
        ctx.stroke();
      }

      // Subtle satellite scan crosshair
      const scanY = ((t * 95) % (height + 120)) - 60;
      const grad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
      grad.addColorStop(0, 'rgba(13, 110, 79, 0)');
      grad.addColorStop(0.5, 'rgba(13, 110, 79, 0.045)');
      grad.addColorStop(1, 'rgba(13, 110, 79, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanY - 40, width, 80);

      rafId = requestAnimationFrame(draw);
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      rafId = requestAnimationFrame(draw);
    } else {
      draw();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-90"
    />
  );
}
