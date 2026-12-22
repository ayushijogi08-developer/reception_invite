import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { INVITE_IMAGES } from '../data/invite';

const SOIREE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SPARK_COUNT = 30;

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

interface CurtainCoverProps {
  onStartMusic: () => void;
  onHeroZoomStart: () => void;
  onCurtainDone: () => void;
}

export function CurtainCover({
  onStartMusic,
  onHeroZoomStart,
  onCurtainDone,
}: CurtainCoverProps) {
  const { content, isMarathi } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const [tapPhase, setTapPhase] = useState<'idle' | 'pressed' | 'burst' | 'opening'>('idle');
  const [curtainsOpen, setCurtainsOpen] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);
  const tappedRef = useRef(false);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const stopSparks = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const triggerSparks = useCallback(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = width / 2;
    const cy = height / 2;
    const palette = ['#F1DDA7', '#D4B36A', '#F5EFE2'];

    const sparks: Spark[] = Array.from({ length: SPARK_COUNT }, (_, i) => {
      const angle = (Math.PI * 2 * i) / SPARK_COUNT + (Math.random() - 0.5) * 0.25;
      const speed = 2.4 + Math.random() * 4.2;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.5 + Math.random() * 2.2,
        alpha: 1,
        decay: 0.018 + Math.random() * 0.014,
        color: palette[i % palette.length] ?? '#D4B36A',
      };
    });

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = 0;

      for (const s of sparks) {
        if (s.alpha <= 0) continue;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy *= 0.96;
        s.alpha = Math.max(0, s.alpha - s.decay);

        if (s.alpha > 0) {
          alive += 1;
          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      if (alive > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
        rafRef.current = null;
      }
    };

    stopSparks();
    rafRef.current = requestAnimationFrame(tick);
  }, [prefersReducedMotion, stopSparks]);

  useEffect(() => {
    return () => {
      clearAllTimers();
      stopSparks();
    };
  }, [clearAllTimers, stopSparks]);

  const handleTap = () => {
    if (tappedRef.current) return;
    tappedRef.current = true;

    // 0.0s: seal presses to 0.94, music starts
    setTapPhase('pressed');
    onStartMusic();

    if (prefersReducedMotion) {
      timersRef.current.push(
        window.setTimeout(() => {
          setTapPhase('burst');
          setCurtainsOpen(true);
          onHeroZoomStart();
        }, 150),
        window.setTimeout(() => {
          onCurtainDone();
        }, 700),
      );
      return;
    }

    // 0.2s: seal scales to 1.2 and fades, with 30 gold sparks bursting outward
    timersRef.current.push(
      window.setTimeout(() => {
        setTapPhase('burst');
        triggerSparks();
      }, 200),
    );

    // 0.5s: curtains slide out to the sides over 1.8s with scaleX(0.85)
    timersRef.current.push(
      window.setTimeout(() => {
        setTapPhase('opening');
        setCurtainsOpen(true);
      }, 500),
    );

    // 1.2s: hero behind scales from 1.08 to 1
    timersRef.current.push(
      window.setTimeout(() => {
        onHeroZoomStart();
      }, 1200),
    );

    // 2.3s: remove curtain from the page and start hero sequence
    timersRef.current.push(
      window.setTimeout(() => {
        onCurtainDone();
      }, 2300),
    );
  };

  const sealAnimate = (() => {
    if (prefersReducedMotion) {
      if (tapPhase === 'burst' || tapPhase === 'opening') {
        return { opacity: 0 };
      }
      return { opacity: 1 };
    }

    if (tapPhase === 'pressed') {
      return { scale: 0.94, opacity: 1 };
    }
    if (tapPhase === 'burst' || tapPhase === 'opening') {
      return { scale: 1.2, opacity: 0 };
    }
    // Idle: breathe between scale 1 and 1.03 three times, then rest
    return {
      scale: [1, 1.03, 1],
      opacity: 1,
    };
  })();

  const sealTransition = (() => {
    if (prefersReducedMotion) {
      return { duration: 0.4, ease: SOIREE_EASE };
    }
    if (tapPhase === 'pressed') {
      return { duration: 0.16, ease: SOIREE_EASE };
    }
    if (tapPhase === 'burst' || tapPhase === 'opening') {
      return { duration: 0.45, ease: SOIREE_EASE };
    }
    return {
      duration: 2.2,
      repeat: 2,
      ease: 'easeInOut' as const,
    };
  })();

  return (
    <div
      className="fixed inset-0 z-30 flex justify-center overflow-hidden"
      aria-modal="true"
      role="dialog"
      aria-label={content.ui.tapToEnter}
    >
      <div className="relative h-[100svh] w-full max-w-[430px] overflow-hidden">
        {/* Left velvet curtain panel */}
        <motion.div
          initial={{ x: '0%', scaleX: 1 }}
          animate={
            curtainsOpen
              ? prefersReducedMotion
                ? { opacity: 0 }
                : { x: '-104%', scaleX: 0.85 }
              : { x: '0%', scaleX: 1, opacity: 1 }
          }
          transition={{
            duration: prefersReducedMotion ? 0.5 : 1.8,
            ease: SOIREE_EASE,
          }}
          style={{ transformOrigin: 'left center' }}
          className="pointer-events-none absolute inset-y-0 left-0 w-[53%] overflow-hidden"
        >
          <img
            src={INVITE_IMAGES.velvetCurtainLeft}
            alt=""
            aria-hidden="true"
            className="h-full w-[225%] max-w-none object-cover object-left"
          />
        </motion.div>

        {/* Right velvet curtain panel (mirrored) */}
        <motion.div
          initial={{ x: '0%', scaleX: 1 }}
          animate={
            curtainsOpen
              ? prefersReducedMotion
                ? { opacity: 0 }
                : { x: '104%', scaleX: 0.85 }
              : { x: '0%', scaleX: 1, opacity: 1 }
          }
          transition={{
            duration: prefersReducedMotion ? 0.5 : 1.8,
            ease: SOIREE_EASE,
          }}
          style={{ transformOrigin: 'right center' }}
          className="pointer-events-none absolute inset-y-0 right-0 w-[53%] overflow-hidden"
        >
          <img
            src={INVITE_IMAGES.velvetCurtainLeft}
            alt=""
            aria-hidden="true"
            className="absolute right-0 top-0 h-full w-[225%] max-w-none -scale-x-100 object-cover object-left"
          />
        </motion.div>

        {/* 30 gold sparks canvas (stops automatically when finished) */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {!curtainsOpen && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="fx-sunburst" style={{ top: '50%' }} />
            <div className="fx-beam fx-beam-l" />
            <div className="fx-beam fx-beam-r" />
          </div>
        )}

        {/* Center wax seal + initials + Tap to Enter */}
        <button
          type="button"
          onClick={handleTap}
          className={[
            'absolute inset-0 z-10 flex flex-col items-center justify-center',
            'focus-visible:outline-none',
            tapPhase !== 'idle' ? 'pointer-events-none' : 'cursor-pointer',
          ].join(' ')}
          aria-label={content.ui.tapToEnter}
        >
          <motion.div
            animate={sealAnimate}
            transition={sealTransition}
            className="relative flex h-40 w-40 items-center justify-center"
          >
            <span aria-hidden="true" className="fx-ring" />
            <span aria-hidden="true" className="fx-ring" style={{ animationDelay: '1.2s' }} />
            <img
              src={INVITE_IMAGES.waxSeal}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)]"
            />
            <span
              className={[
                'absolute inset-0 flex items-center justify-center text-navy drop-shadow-[0_1px_0_rgba(241,221,167,0.45)]',
                isMarathi
                  ? 'lang-mr text-xl font-semibold'
                  : 'font-display text-lg font-semibold uppercase tracking-[0.18em]',
              ].join(' ')}
            >
              {content.ui.initials}
            </span>
          </motion.div>

          <motion.span
            animate={{
              opacity: tapPhase === 'idle' ? 1 : 0,
            }}
            transition={{ duration: 0.35, ease: SOIREE_EASE }}
            className={[
              'mt-5 rounded-deco navy-text-backing border border-gold/40 px-4 py-1.5 text-gold-light',
              isMarathi
                ? 'lang-mr text-base'
                : 'font-display text-xs uppercase tracking-[0.18em]',
            ].join(' ')}
          >
            {content.ui.tapToEnter}
          </motion.span>
        </button>
      </div>
    </div>
  );
}
