import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface P { x: number; y: number; vx: number; vy: number; r: number; life: number; phase: number; burst: boolean }

/** One full-screen layer: floating gold dust, twinkling stars, shooting stars and tap sparkles. */
export function MagicCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || reduced) return;
    let w = 0, h = 0, raf = 0, nextStar = 2500;
    let star: { x: number; y: number; t: number } | null = null;
    const resize = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * d; canvas.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    resize();

    // pre-rendered glow sprite keeps each frame cheap
    const glow = document.createElement('canvas');
    glow.width = glow.height = 32;
    const g = glow.getContext('2d')!;
    const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(255,246,214,1)');
    grad.addColorStop(0.3, 'rgba(241,221,167,.6)');
    grad.addColorStop(1, 'rgba(212,179,106,0)');
    g.fillStyle = grad; g.fillRect(0, 0, 32, 32);

    const spawn = (): P => ({
      x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.45, r: 2 + Math.random() * 5, life: 1,
      phase: Math.random() * 6.3, burst: false,
    });
    const parts: P[] = Array.from({ length: 55 }, spawn);

    const tap = (e: PointerEvent) => {
      for (let i = 0; i < 22; i++) {
        const a = (i / 22) * Math.PI * 2, s = 1.5 + Math.random() * 3.5;
        parts.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 3 + Math.random() * 5, life: 1, phase: i, burst: true });
      }
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]!;
        p.x += p.vx; p.y += p.vy;
        if (p.burst) {
          p.vx *= 0.95; p.vy = p.vy * 0.95 + 0.06; p.life -= 0.018;
          if (p.life <= 0) { parts.splice(i, 1); continue; }
        } else if (p.y < -10) Object.assign(p, spawn(), { y: h + 10 });
        ctx.globalAlpha = p.burst ? p.life : 0.25 + 0.55 * Math.abs(Math.sin(t * 0.0012 + p.phase));
        ctx.drawImage(glow, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      }
      if (t > nextStar) { star = { x: Math.random() * w * 0.6, y: Math.random() * h * 0.35, t }; nextStar = t + 4500; }
      if (star) {
        const k = (t - star.t) / 900;
        if (k >= 1) star = null;
        else for (let j = 0; j < 14; j++) {
          ctx.globalAlpha = (1 - j / 14) * Math.sin(k * Math.PI);
          ctx.drawImage(glow, star.x + k * 260 - j * 6, star.y + k * 130 - j * 3, 8, 8);
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(draw); };
    raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', tap);
    document.addEventListener('visibilitychange', vis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', tap);
      document.removeEventListener('visibilitychange', vis);
    };
  }, [reduced]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[45] h-full w-full" />;
}
