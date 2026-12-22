import { Backdrop } from '../fx/Backdrop';
import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { INVITE_IMAGES } from '../data/invite';
import { GoldDivider } from './GoldDivider';
import { GoldDustCanvas } from './GoldDustCanvas';
import { GoldText } from './GoldText';
import { Reveal } from './Reveal';

const SOIREE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FirstScreenHeroProps {
  zoomToRest: boolean;
  sequenceStarted: boolean;
}

interface MaskedNameProps {
  active: boolean;
  delay: number;
  reducedMotion: boolean | null;
  children: React.ReactNode;
}

function MaskedReveal({
  active,
  delay,
  reducedMotion,
  children,
}: MaskedNameProps) {
  return (
    <div className="relative max-w-full overflow-hidden px-1">
      <motion.div
        initial={reducedMotion ? { opacity: 0 } : { clipPath: 'inset(-20% 100% -20% 0%)', scale: 1.25, opacity: 0 }}
        animate={
          active
            ? reducedMotion
              ? { opacity: 1 }
              : { clipPath: 'inset(-20% -5% -20% 0%)', scale: 1, opacity: 1 }
            : reducedMotion
              ? { opacity: 0 }
              : { clipPath: 'inset(-20% 100% -20% 0%)', scale: 1.25, opacity: 0 }
        }
        transition={{
          duration: reducedMotion ? 0.45 : 1.4,
          delay: active ? delay : 0,
          ease: SOIREE_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function FirstScreenHero({
  zoomToRest,
  sequenceStarted,
}: FirstScreenHeroProps) {
  const { content, isMarathi } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { hero, ui } = content;

  return (
    <motion.div
      initial={prefersReducedMotion ? { scale: 1 } : { scale: 1.08 }}
      animate={{ scale: zoomToRest || prefersReducedMotion ? 1 : 1.08 }}
      transition={{ duration: 1.1, ease: SOIREE_EASE }}
      className="w-full origin-center"
    >
      <section
        ref={sectionRef}
        id="hero"
        className="relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden bg-navy px-4 pb-8 pt-0"
      >
        {/* Background: bg-hero */}
        <Backdrop src={INVITE_IMAGES.archNavyBackdrop} eager />

        {/* 25 slow gold dust particles, paused when hero is off screen */}
        <GoldDustCanvas active={sequenceStarted} containerRef={sectionRef} />

        {/* 1 & 2: Chandelier + soft warm glow layer behind it */}
        <div className="relative z-10 flex w-full flex-col items-center">
          {/* 2. Warm glow layer behind chandelier fading 0 -> 0.8 */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: sequenceStarted ? 0.8 : 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.5 : 1.1,
              delay: sequenceStarted ? 0.35 : 0,
              ease: SOIREE_EASE,
            }}
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(241, 221, 167, 0.42) 0%, rgba(212, 179, 106, 0.16) 44%, rgba(11, 20, 38, 0) 72%)',
            }}
            className="pointer-events-none absolute -top-6 h-64 w-64 rounded-full"
          />

          {/* 1. Chandelier drops from 40px above, swings 1.5deg twice from top point and stops */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { y: -40, opacity: 0, rotate: 0 }
            }
            animate={
              sequenceStarted
                ? prefersReducedMotion
                  ? { opacity: 1 }
                  : {
                      y: 0,
                      opacity: 1,
                      rotate: [0, 1.5, -1.5, 1.5, -1.5, 0],
                    }
                : prefersReducedMotion
                  ? { opacity: 0 }
                  : { y: -40, opacity: 0, rotate: 0 }
            }
            transition={{
              y: { duration: 0.75, ease: SOIREE_EASE },
              opacity: { duration: 0.6, ease: SOIREE_EASE },
              rotate: {
                delay: 0.55,
                duration: 2.2,
                times: [0, 0.2, 0.4, 0.6, 0.8, 1],
                ease: 'easeInOut',
              },
            }}
            style={{ transformOrigin: 'top center' }}
            className="relative w-40 max-w-[46%]"
          >
            <img
              src={INVITE_IMAGES.chandelier}
              alt=""
              aria-hidden="true"
              className="fx-swing h-auto w-full object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.6)]"
            />
          </motion.div>
        </div>

        {/* Center typography card with 70% navy backing */}
        <div className="navy-text-backing relative z-10 flex w-full flex-col items-center gap-4 rounded-deco border border-gold/30 px-4 py-7 text-center">
          {/* 3. "WEDDING RECEPTION" in small Cinzel */}
          <Reveal active={sequenceStarted} delay={0.65}>
            <p
              className={
                isMarathi
                  ? 'lang-mr text-base text-gold-light'
                  : 'font-display text-xs uppercase tracking-[0.18em] text-gold-light'
              }
            >
              {hero.eyebrow}
            </p>
          </Reveal>

          {/* 4 & 5. Groom, &, Bride in GoldText Pinyon Script with sliding masks + single light shimmer */}
          <div className="relative flex w-full flex-col items-center gap-1 overflow-hidden py-1">
            <MaskedReveal
              active={sequenceStarted}
              delay={0.85}
              reducedMotion={prefersReducedMotion}
            >
              <GoldText
                as="h1"
                className={
                  isMarathi
                    ? 'lang-mr break-words text-[clamp(2.1rem,9vw,2.75rem)] leading-snug'
                    : 'font-script break-words text-[clamp(2.5rem,12vw,3.75rem)] leading-[1.15]'
                }
              >
                {hero.groom}
              </GoldText>
            </MaskedReveal>

            <MaskedReveal
              active={sequenceStarted}
              delay={1.03}
              reducedMotion={prefersReducedMotion}
            >
              <span
                className={
                  isMarathi
                    ? 'lang-mr text-base text-gold/90'
                    : 'font-display text-xs uppercase tracking-[0.18em] text-gold/90'
                }
              >
                {hero.ampersand}
              </span>
            </MaskedReveal>

            <MaskedReveal
              active={sequenceStarted}
              delay={1.21}
              reducedMotion={prefersReducedMotion}
            >
              <GoldText
                as="p"
                className={
                  isMarathi
                    ? 'lang-mr break-words text-[clamp(2.1rem,9vw,2.75rem)] leading-snug'
                    : 'font-script break-words text-[clamp(2.5rem,12vw,3.75rem)] leading-[1.15]'
                }
              >
                {hero.bride}
              </GoldText>
            </MaskedReveal>

            {/* 5. One light shimmer sweeps across the names once */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={{ x: '-130%', opacity: 0 }}
                animate={
                  sequenceStarted
                    ? { x: '130%', opacity: [0, 0.9, 0] }
                    : { x: '-130%', opacity: 0 }
                }
                transition={{
                  duration: 1.15,
                  delay: sequenceStarted ? 1.75 : 0,
                  ease: SOIREE_EASE,
                }}
                style={{
                  background:
                    'linear-gradient(105deg, transparent 30%, rgba(241, 221, 167, 0.36) 50%, transparent 70%)',
                }}
                className="pointer-events-none absolute inset-0"
              />
            )}
          </div>

          <Reveal
            active={sequenceStarted}
            delay={1.85}
            className="w-full max-w-[210px]"
          >
            <GoldDivider />
          </Reveal>

          {/* 6. "request the pleasure of your company", then date and city */}
          <Reveal active={sequenceStarted} delay={2.05}>
            <p
              className={
                isMarathi
                  ? 'lang-mr text-base text-ivory/95'
                  : 'text-base italic tracking-wide text-ivory/95'
              }
            >
              {hero.subtitle}
            </p>
          </Reveal>

          <Reveal active={sequenceStarted} delay={2.23}>
            <div className="space-y-0.5 text-ivory">
              <p
                className={
                  isMarathi
                    ? 'lang-mr text-base text-gold-light'
                    : 'font-display text-xs uppercase tracking-[0.18em] text-gold-light'
                }
              >
                {hero.date}
              </p>
              <p className={isMarathi ? 'lang-mr text-base' : 'text-base text-ivory/90'}>
                {hero.time} · {hero.venue}, {hero.city}
              </p>
            </div>
          </Reveal>
        </div>

        {/* 7. Small scroll arrow */}
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
          animate={
            sequenceStarted
              ? { opacity: 0.85, y: 0 }
              : { opacity: 0, y: prefersReducedMotion ? 0 : 8 }
          }
          transition={{
            duration: 0.8,
            delay: sequenceStarted ? 2.55 : 0,
            ease: SOIREE_EASE,
          }}
          className="relative z-10 mt-3 flex flex-col items-center gap-1 text-gold-light"
          aria-label={ui.scrollCue}
        >
          <ChevronDown className="h-5 w-5" aria-hidden="true" />
        </motion.div>
      </section>
    </motion.div>
  );
}
