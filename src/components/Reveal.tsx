import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

const SOIREE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const STAGGER_STEP = 0.18;
const REVEAL_DURATION = 0.9;

interface RevealProps {
  children: ReactNode;
  index?: number;
  delay?: number;
  /** When provided, controls animation explicitly instead of whileInView */
  active?: boolean;
  className?: string;
}

export function Reveal({
  children,
  index = 0,
  delay,
  active,
  className = '',
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const resolvedDelay = delay ?? index * STAGGER_STEP;
  const isControlled = active !== undefined;

  if (prefersReducedMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={isControlled ? { opacity: active ? 1 : 0 } : undefined}
        whileInView={isControlled ? undefined : { opacity: 1 }}
        viewport={isControlled ? undefined : { once: true, amount: 0.15 }}
        transition={{
          duration: 0.45,
          delay: isControlled && !active ? 0 : resolvedDelay,
          ease: SOIREE_EASE,
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.92, rotateX: 35 }}
      animate={
        isControlled
          ? active
            ? { opacity: 1, y: 0, scale: 1, rotateX: 0 }
            : { opacity: 0, y: 40, scale: 0.92, rotateX: 35 }
          : undefined
      }
      whileInView={isControlled ? undefined : { opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      viewport={isControlled ? undefined : { once: true, amount: 0.15 }}
      transition={{
        duration: REVEAL_DURATION,
        delay: isControlled && !active ? 0 : resolvedDelay,
        ease: SOIREE_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
