import { motion } from 'framer-motion';

export function GoldDivider({ className = '' }: { className?: string }) {
  const line = (dir: 'left' | 'right') => (
    <motion.span
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: dir === 'left' ? 'right' : 'left' }}
      className="h-px flex-1 bg-gold"
    />
  );
  return (
    <div aria-hidden="true" className={`flex w-full items-center justify-center gap-3 ${className}`}>
      {line('left')}
      <span className="fx-diamond h-2.5 w-2.5 border border-gold-light bg-gold/40" />
      {line('right')}
    </div>
  );
}
