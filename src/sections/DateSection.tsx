import { Backdrop } from '../fx/Backdrop';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { INVITE_IMAGES } from '../data/invite';
import { DecoButton } from '../components/DecoButton';
import { GoldDivider } from '../components/GoldDivider';
import { GoldText } from '../components/GoldText';
import { Reveal } from '../components/Reveal';

const SOIREE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
}

function getRemaining(targetIso: string): CountdownParts {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, finished: false };
}

function padTwo(n: number): string {
  return String(n).padStart(2, '0');
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  alpha: number;
  decay: number;
  rot: number;
  vRot: number;
  color: string;
  kind: 'bubble' | 'confetti';
}

function AnimatedDigit({
  value,
  reducedMotion,
}: {
  value: string;
  reducedMotion: boolean | null;
}) {
  return (
    <span className="relative inline-flex h-8 min-w-[2.2ch] items-center justify-center overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={reducedMotion ? { opacity: 0 } : { y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { y: -12, opacity: 0 }}
          transition={{ duration: 0.35, ease: SOIREE_EASE }}
          className="gold-text-gradient inline-block font-display text-xl font-semibold tabular-nums"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function DateSection() {
  const { content, isMarathi } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const { dateSection, hero } = content;

  const [pourState, setPourState] = useState<'idle' | 'pouring' | 'revealed'>(
    'idle',
  );
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getRemaining(dateSection.eventIsoDate),
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getRemaining(dateSection.eventIsoDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, [dateSection.eventIsoDate]);

  const stopCanvas = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      stopCanvas();
    };
  }, [stopCanvas]);

  const runParticleBurst = useCallback(
    (mode: 'bubbles' | 'confetti') => {
      if (prefersReducedMotion) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const palette = ['#F1DDA7', '#D4B36A', '#F5EFE2'];
      const particles: Particle[] =
        mode === 'bubbles'
          ? Array.from({ length: 20 }, (_, i) => ({
              x: width * 0.5 + (Math.random() - 0.5) * 90,
              y: height * 0.42 + (Math.random() - 0.5) * 18,
              vx: (Math.random() - 0.5) * 0.45,
              vy: -0.9 - Math.random() * 1.1,
              w: 1.8 + Math.random() * 2.2,
              h: 1.8 + Math.random() * 2.2,
              alpha: 0.95,
              decay: 0.012 + Math.random() * 0.008,
              rot: 0,
              vRot: 0,
              color: palette[i % palette.length] ?? '#F1DDA7',
              kind: 'bubble',
            }))
          : Array.from({ length: 34 }, (_, i) => ({
              x: Math.random() * width,
              y: -12 - Math.random() * 60,
              vx: (Math.random() - 0.5) * 1.4,
              vy: 1.6 + Math.random() * 2.0,
              w: 4 + Math.random() * 4,
              h: 2.5 + Math.random() * 3,
              alpha: 0.95,
              decay: 0.004 + Math.random() * 0.003,
              rot: Math.random() * Math.PI * 2,
              vRot: (Math.random() - 0.5) * 0.1,
              color: palette[i % palette.length] ?? '#D4B36A',
              kind: 'confetti',
            }));

      const tick = () => {
        ctx.clearRect(0, 0, width, height);
        let alive = 0;

        for (const p of particles) {
          if (p.alpha <= 0) continue;
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vRot;
          p.alpha = Math.max(0, p.alpha - p.decay);

          if (p.kind === 'confetti' && p.y > height + 10) {
            p.alpha = 0;
          }

          if (p.alpha > 0) {
            alive += 1;
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            if (p.kind === 'bubble') {
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.w, 0, Math.PI * 2);
              ctx.fill();
            } else {
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot);
              ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            }
            ctx.restore();
          }
        }

        if (alive > 0) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, width, height);
          rafRef.current = null;
        }
      };

      stopCanvas();
      rafRef.current = requestAnimationFrame(tick);
    },
    [prefersReducedMotion, stopCanvas],
  );

  const handlePour = () => {
    if (pourState !== 'idle') return;
    setPourState('pouring');

    if (prefersReducedMotion) {
      timersRef.current.push(
        window.setTimeout(() => setPourState('revealed'), 250),
      );
      return;
    }

    // 4. 20 bubbles rise & fade as liquid fills
    timersRef.current.push(
      window.setTimeout(() => runParticleBurst('bubbles'), 950),
    );

    // 5. Bottle leaves, gold confetti falls once
    timersRef.current.push(
      window.setTimeout(() => runParticleBurst('confetti'), 1950),
    );

    // 6. Date reveals in double gold frame
    timersRef.current.push(
      window.setTimeout(() => setPourState('revealed'), 2200),
    );
  };

  const isPouring = pourState === 'pouring';
  const isRevealed = pourState === 'revealed';

  const countdownItems = [
    { key: 'days', value: padTwo(countdown.days), label: dateSection.countdownLabels.days },
    { key: 'hours', value: padTwo(countdown.hours), label: dateSection.countdownLabels.hours },
    { key: 'minutes', value: padTwo(countdown.minutes), label: dateSection.countdownLabels.minutes },
    { key: 'seconds', value: padTwo(countdown.seconds), label: dateSection.countdownLabels.seconds },
  ];

  return (
    <section
      id="date"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden bg-navy px-4 py-20"
    >
      {/* Background: bg-date */}
      <Backdrop src={INVITE_IMAGES.ballroomPortalBackdrop} />

      {/* Confetti & Bubbles canvas (stops when finished) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />

      {/* Heading */}
      <div className="navy-text-backing relative z-10 flex w-full flex-col items-center gap-3 rounded-deco border border-gold/30 px-5 py-4 text-center">
        <Reveal index={0}>
          <GoldText
            as="h2"
            className={
              isMarathi
                ? 'lang-mr text-xl'
                : 'font-display text-sm uppercase tracking-[0.18em]'
            }
          >
            {dateSection.heading}
          </GoldText>
        </Reveal>
      </div>

      {/* Interactive Toast Stage */}
      <div className="relative z-10 my-6 flex w-full flex-col items-center">
        <div className="relative flex h-64 w-64 items-center justify-center">
          {/* 1. Bottle slides in from upper right, tilts, then leaves */}
          {!prefersReducedMotion && (
            <motion.img
              src={INVITE_IMAGES.champagneBottle}
              alt=""
              aria-hidden="true"
              initial={{ x: 120, y: -90, rotate: 15, opacity: 0 }}
              animate={
                isPouring
                  ? {
                      x: [120, 38, 38, 130],
                      y: [-90, -56, -56, -95],
                      rotate: [15, -48, -48, 10],
                      opacity: [0, 1, 1, 0],
                    }
                  : { x: 120, y: -90, rotate: 15, opacity: 0 }
              }
              transition={{
                duration: 2.1,
                times: [0, 0.25, 0.78, 1],
                ease: SOIREE_EASE,
              }}
              className="pointer-events-none absolute z-20 h-36 w-auto object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)]"
            />
          )}

          {/* 2. Thin gold stream with scaleY from the top */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 0, opacity: 0 }}
              animate={
                isPouring
                  ? {
                      scaleY: [0, 1, 1, 0],
                      opacity: [0, 0.95, 0.95, 0],
                    }
                  : { scaleY: 0, opacity: 0 }
              }
              transition={{
                duration: 1.35,
                delay: 0.45,
                times: [0, 0.2, 0.8, 1],
                ease: SOIREE_EASE,
              }}
              style={{ transformOrigin: 'top center' }}
              className="pointer-events-none absolute left-1/2 top-[22%] z-10 h-16 w-[2px] -translate-x-1/2 bg-gradient-to-b from-gold-light via-gold to-gold-light"
            />
          )}

          {/* 3. Liquid rising inside fixed coupe bowl clip shape */}
          <div
            aria-hidden="true"
            style={{
              clipPath: 'polygon(22% 27%, 78% 27%, 68% 44%, 52% 48%, 48% 48%, 32% 44%)',
            }}
            className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
          >
            <motion.div
              initial={{ scaleY: 0, opacity: 0 }}
              animate={
                isPouring || isRevealed
                  ? { scaleY: 1, opacity: 0.72 }
                  : { scaleY: 0, opacity: 0 }
              }
              transition={{
                duration: prefersReducedMotion ? 0.4 : 1.1,
                delay: prefersReducedMotion ? 0 : 0.75,
                ease: SOIREE_EASE,
              }}
              style={{ transformOrigin: 'bottom center' }}
              className="absolute inset-x-[20%] bottom-[52%] top-[27%] bg-gradient-to-t from-gold via-gold-light/85 to-gold-light/60"
            />
          </div>

          {/* Coupe Glass */}
          <img
            src={INVITE_IMAGES.champagneCoupe}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none relative z-10 h-full w-auto object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
          />
        </div>

        {/* Tap to Pour button (keyboard-accessible) */}
        <div className="mt-4 w-full max-w-[220px]">
          <DecoButton
            onClick={handlePour}
            disabled={pourState !== 'idle'}
            aria-label={dateSection.pourCta}
            className={pourState !== 'idle' ? 'opacity-60' : ''}
          >
            {isRevealed ? dateSection.pouredLabel : dateSection.pourCta}
          </DecoButton>
        </div>

        {/* 6. Reserved-space double gold frame for the revealed date */}
        <div
          aria-live="polite"
          className="mt-6 flex min-h-[112px] w-full items-center justify-center"
        >
          <motion.div
            initial={false}
            animate={
              isRevealed
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: prefersReducedMotion ? 0 : 12 }
            }
            transition={{ duration: 0.85, ease: SOIREE_EASE }}
            className="navy-text-backing flex w-full flex-col items-center gap-1.5 rounded-deco border border-gold px-5 py-4 text-center outline outline-1 outline-gold/55 outline-offset-[-5px]"
          >
            <GoldText
              as="p"
              className={
                isMarathi
                  ? 'lang-mr text-2xl'
                  : 'font-display text-lg uppercase tracking-[0.18em]'
              }
            >
              {hero.date}
            </GoldText>
            <p className={isMarathi ? 'lang-mr text-base' : 'text-base text-ivory/90'}>
              {hero.time} · {hero.venue}, {hero.city}
            </p>
            {isRevealed && (
              <span className="sr-only">{dateSection.revealedAnnouncement}</span>
            )}
          </motion.div>
        </div>
      </div>

      {/* Countdown below */}
      <div className="navy-text-backing relative z-10 flex w-full flex-col items-center gap-4 rounded-deco border border-gold/30 px-4 py-5 text-center">
        <GoldDivider className="max-w-[180px]" />

        {countdown.finished ? (
          <GoldText
            as="p"
            className={
              isMarathi
                ? 'lang-mr text-lg'
                : 'font-display text-sm uppercase tracking-[0.18em]'
            }
          >
            {dateSection.celebrationBegun}
          </GoldText>
        ) : (
          <div className="grid w-full grid-cols-4 gap-1.5 min-[360px]:gap-2">
            {countdownItems.map((item) => (
              <div key={item.key} className="flex flex-col items-center gap-1.5">
                {/* Double gold ring (stays still) */}
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-navy/85 outline outline-1 outline-gold/55 outline-offset-[-4px] min-[360px]:h-14 min-[360px]:w-14 sm:h-16 sm:w-16">
                  <AnimatedDigit
                    value={item.value}
                    reducedMotion={prefersReducedMotion}
                  />
                </div>
                <span
                  className={
                    isMarathi
                      ? 'lang-mr text-xs text-gold-light'
                      : 'font-display text-[11px] uppercase tracking-[0.14em] text-gold-light'
                  }
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
