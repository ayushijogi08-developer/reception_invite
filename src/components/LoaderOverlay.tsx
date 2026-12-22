import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { GoldText } from './GoldText';

const SOIREE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface LoaderOverlayProps {
  progress: number;
  isReady: boolean;
}

export function LoaderOverlay({ progress, isReady }: LoaderOverlayProps) {
  const { content, isMarathi } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={content.ui.loading}
      initial={{ opacity: 1 }}
      animate={{ opacity: isReady ? 0 : 1 }}
      transition={{ duration: 0.55, ease: SOIREE_EASE }}
      className={[
        'fixed inset-0 z-50 flex items-center justify-center bg-navy',
        isReady ? 'pointer-events-none' : '',
      ].join(' ')}
    >
      <div className="flex w-full max-w-[430px] flex-col items-center justify-center px-8">
        {/* Thin gold diamond frame */}
        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }
          }
          animate={
            prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }
          }
          transition={{ duration: 0.8, ease: SOIREE_EASE }}
          className="relative flex h-36 w-36 items-center justify-center"
        >
          <div
            aria-hidden="true"
            className="absolute inset-3 rotate-45 border border-gold/80 outline outline-1 outline-gold/35 outline-offset-[-6px]"
          />

          {/* Initials revealed left-to-right via sliding transform mask */}
          <div className="relative overflow-hidden px-3 py-1">
            <GoldText
              as="span"
              className={
                isMarathi
                  ? 'lang-mr text-2xl'
                  : 'font-display text-xl uppercase tracking-[0.18em]'
              }
            >
              {content.ui.initials}
            </GoldText>
            {!prefersReducedMotion && (
              <motion.span
                aria-hidden="true"
                initial={{ x: '0%' }}
                animate={{ x: '105%' }}
                transition={{ duration: 0.95, delay: 0.2, ease: SOIREE_EASE }}
                className="absolute inset-0 bg-navy"
              />
            )}
          </div>
        </motion.div>

        {/* Thin gold progress bar (scaleX) */}
        <div
          aria-hidden="true"
          className="mt-10 h-px w-44 overflow-hidden bg-gold/25"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progress }}
            transition={{ duration: 0.35, ease: SOIREE_EASE }}
            style={{ transformOrigin: 'left center' }}
            className="h-full w-full bg-gradient-to-r from-gold via-gold-light to-gold"
          />
        </div>
      </div>
    </motion.div>
  );
}
