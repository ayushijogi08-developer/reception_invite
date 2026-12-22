import { Backdrop } from '../fx/Backdrop';
import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Cake,
  Music,
  Sparkles,
  UtensilsCrossed,
  Wine,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { INVITE_IMAGES, type ProgrammeIconKey } from '../data/invite';
import { GoldDivider } from '../components/GoldDivider';
import { GoldText } from '../components/GoldText';

const SOIREE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ICON_MAP: Record<ProgrammeIconKey, LucideIcon> = {
  drinks: Wine,
  entrance: Sparkles,
  toast: Cake,
  dinner: UtensilsCrossed,
  music: Music,
};

export default function ProgrammeSection() {
  const { content, isMarathi } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.2 });

  const { schedule } = content;
  const totalItems = schedule.items.length;

  return (
    <section
      id="programme"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-navy px-4 py-20"
    >
      {/* Background: bg-programme */}
      <Backdrop src={INVITE_IMAGES.wineVelvetBackdrop} />

      {/* Fine-dining menu card: tall navy at 85% opacity, double gold border, 4 corner ornaments */}
      <div
        ref={cardRef}
        className="relative z-10 flex w-full flex-col items-center rounded-deco border border-gold bg-navy/85 px-6 py-12 text-center outline outline-1 outline-gold/55 outline-offset-[-6px]"
      >
        {/* Mirrored corner ornaments */}
        <img
          src={INVITE_IMAGES.decoCorner}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-2 top-2 h-11 w-auto opacity-85 sm:h-14"
        />
        <img
          src={INVITE_IMAGES.decoCorner}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-2 h-11 w-auto -scale-x-100 opacity-85 sm:h-14"
        />
        <img
          src={INVITE_IMAGES.decoCorner}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-2 h-11 w-auto -scale-y-100 opacity-85 sm:h-14"
        />
        <img
          src={INVITE_IMAGES.decoCorner}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 h-11 w-auto -scale-x-100 -scale-y-100 opacity-85 sm:h-14"
        />

        {/* Title */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={
            isInView
              ? { opacity: 1, y: 0 }
              : prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16 }
          }
          transition={{ duration: 0.9, ease: SOIREE_EASE }}
          className="flex w-full flex-col items-center gap-4"
        >
          <GoldText
            as="h2"
            className={
              isMarathi
                ? 'lang-mr text-2xl'
                : 'font-display text-lg uppercase tracking-[0.18em]'
            }
          >
            {schedule.heading}
          </GoldText>
          <GoldDivider className="max-w-[180px]" />
        </motion.div>

        {/* Timeline rows with growing centre gold line */}
        <div className="relative mt-8 flex w-full flex-col gap-7 py-2">
          {/* Centre gold line growing with scaleY */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{
              duration: prefersReducedMotion
                ? 0.4
                : 0.5 + totalItems * 0.18,
              delay: 0.2,
              ease: SOIREE_EASE,
            }}
            style={{ transformOrigin: 'top center' }}
            className="pointer-events-none absolute bottom-4 left-1/2 top-4 w-px -translate-x-1/2 bg-gradient-to-b from-gold/40 via-gold to-gold/40"
          />

          {schedule.items.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            const delay = 0.25 + idx * 0.18;

            return (
              <motion.div
                key={item.time}
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
                }
                animate={
                  isInView
                    ? { opacity: 1, y: 0 }
                    : prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 16 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0.45 : 0.9,
                  delay: isInView ? delay : 0,
                  ease: SOIREE_EASE,
                }}
                className="relative z-10 flex flex-col items-center gap-1.5 bg-navy/90 px-4 py-2"
              >
                <Icon
                  className="h-4 w-4 text-gold"
                  strokeWidth={1.35}
                  aria-hidden="true"
                />
                <span
                  className={
                    isMarathi
                      ? 'lang-mr text-sm text-gold-light'
                      : 'font-display text-xs uppercase tracking-[0.18em] text-gold-light'
                  }
                >
                  {item.time}
                </span>
                <span
                  className={
                    isMarathi
                      ? 'lang-mr text-lg text-ivory'
                      : 'font-body text-xl text-ivory'
                  }
                >
                  {item.title}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
