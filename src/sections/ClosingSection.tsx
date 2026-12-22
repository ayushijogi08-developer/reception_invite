import { Backdrop } from '../fx/Backdrop';
import { useCallback, useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { INVITE_IMAGES } from '../data/invite';
import { DecoButton } from '../components/DecoButton';
import { GoldDivider } from '../components/GoldDivider';
import { GoldText } from '../components/GoldText';
import { Reveal } from '../components/Reveal';

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  color: string;
}

export default function ClosingSection() {
  const { content, isMarathi } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const hasPlayedRef = useRef(false);

  const { closing, hero } = content;

  const stopCanvas = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const timers: number[] = [];
    const sparks: FireworkSpark[] = [];
    const palette = ['#F1DDA7', '#D4B36A', '#F5EFE2'];

    const spawnBurst = (normX: number, normY: number) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      const cx = width * normX;
      const cy = height * normY;
      const count = 26;

      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 1.6 + Math.random() * 2.8;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1.3 + Math.random() * 1.6,
          alpha: 1,
          decay: 0.015 + Math.random() * 0.01,
          color: palette[i % palette.length] ?? '#D4B36A',
        });
      }
    };

    const startAnimation = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      let burstsRemaining = 3;

      const tick = () => {
        ctx.clearRect(0, 0, width, height);
        let alive = 0;

        for (const s of sparks) {
          if (s.alpha <= 0) continue;
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.96;
          s.vy = s.vy * 0.96 + 0.025;
          s.alpha = Math.max(0, s.alpha - s.decay);

          if (s.alpha > 0) {
            alive += 1;
            ctx.globalAlpha = s.alpha;
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.globalAlpha = 1;
        if (alive > 0 || burstsRemaining > 0) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          // Stop canvas completely once all 3 bursts have finished
          ctx.clearRect(0, 0, width, height);
          rafRef.current = null;
        }
      };

      // Three gold firework bursts in the upper sky, 0.5s apart, away from text
      spawnBurst(0.28, 0.22);
      burstsRemaining -= 1;

      timers.push(
        window.setTimeout(() => {
          spawnBurst(0.72, 0.18);
          burstsRemaining -= 1;
        }, 500),
        window.setTimeout(() => {
          spawnBurst(0.5, 0.27);
          burstsRemaining -= 1;
        }, 1000),
      );

      rafRef.current = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          observer.disconnect();
          startAnimation();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
      stopCanvas();
    };
  }, [prefersReducedMotion, stopCanvas]);

  const handleWatchAgain = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="closing"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-end overflow-hidden bg-navy px-4 pb-16 pt-28"
    >
      {/* Background: bg-closing */}
      <Backdrop src={INVITE_IMAGES.starryTerraceBackdrop} />

      {/* Firework canvas (stops completely after 3 bursts) */}
      {!prefersReducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
        />
      )}

      {/* Lower text card, clear of upper-sky fireworks */}
      <div className="navy-text-backing relative z-10 flex w-full flex-col items-center gap-5 rounded-deco border border-gold/35 px-6 py-10 text-center">
        <Reveal index={0}>
          <p
            className={
              isMarathi
                ? 'lang-mr text-lg leading-relaxed text-ivory'
                : 'text-lg italic leading-relaxed text-ivory'
            }
          >
            {closing.message}
          </p>
        </Reveal>

        <Reveal index={1}>
          <p
            className={
              isMarathi
                ? 'lang-mr text-sm text-gold-light'
                : 'font-display text-xs uppercase tracking-[0.18em] text-gold-light'
            }
          >
            {closing.families}
          </p>
        </Reveal>

        <Reveal index={2} className="w-full max-w-[180px]">
          <GoldDivider />
        </Reveal>

        <Reveal index={3}>
          <GoldText
            as="p"
            className={
              isMarathi
                ? 'lang-mr text-3xl'
                : 'font-script text-5xl leading-tight'
            }
          >
            {hero.groom} {hero.ampersand} {hero.bride}
          </GoldText>
        </Reveal>

        <Reveal index={4} className="w-full max-w-[220px] pt-2">
          <DecoButton variant="secondary" onClick={handleWatchAgain}>
            <RotateCcw className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>{closing.watchAgainCta}</span>
          </DecoButton>
        </Reveal>
      </div>
    </section>
  );
}
