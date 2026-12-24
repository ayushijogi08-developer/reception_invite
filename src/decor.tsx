import { motion } from 'framer-motion';
import { useState } from 'react';

/** Optional artwork: shows public/art/<name>.webp when present, otherwise nothing. */
export function Art({ name, className, wide = false }: { name: string; className: string; wide?: boolean }) {
  const [ok, setOk] = useState(true);
  const [okWide, setOkWide] = useState(true);
  if (!ok) return null;
  return (
    <>
      <img src={`/art/${name}.webp`} alt="" onError={() => setOk(false)} className={`pointer-events-none absolute ${className} ${wide && okWide ? 'lg:hidden' : ''}`} />
      {wide && okWide && <img src={`/art/${name}-wide.${name === 'door-left' ? 'webp' : 'png'}`} alt="" onError={() => setOkWide(false)} className={`pointer-events-none absolute hidden lg:block ${className}`} />}
    </>
  );
}

function Flower({ x, y, s, c, d }: { x: number; y: number; s: number; c: string; d: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <motion.g initial={{ scale: 0, rotate: -90 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ delay: d, duration: 1.2, type: 'spring' }}>
        {[[30, 0], [21, 36], [13, 0]].map(([r, o], ring) =>
          [0, 72, 144, 216, 288].map((a) => (
            <ellipse key={`${ring}-${a}`} cx="0" cy={-r! * 0.6} rx={r! * 0.55} ry={r! * 0.65} fill={c} stroke="#fff" strokeWidth="1.2" transform={`rotate(${a + o!})`} opacity={0.75 + ring * 0.12} />
          )))}
        <circle r="5" fill="#D9B45F" />
      </motion.g>
    </g>
  );
}

export function Bouquet({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={`sway pointer-events-none absolute w-44 ${className}`}>
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse key={i} cx={i < 8 ? 25 + i * 21 : 22} cy={i < 8 ? 22 : 25 + (i - 8) * 21} rx="8" ry="21" fill={i % 2 ? '#8FA588' : '#B4C4A8'} transform={`rotate(${i < 8 ? 35 + (i % 2) * 90 : -55 + (i % 2) * 90} ${i < 8 ? 25 + i * 21 : 22} ${i < 8 ? 22 : 25 + (i - 8) * 21})`} />
      ))}
      <Flower x={42} y={42} s={1.45} c="#E9A6A6" d={0.1} />
      <Flower x={104} y={24} s={0.9} c="#F6D5CD" d={0.35} />
      <Flower x={24} y={106} s={0.95} c="#F2BFA8" d={0.5} />
      <Flower x={150} y={14} s={0.55} c="#E9A6A6" d={0.65} />
      <Flower x={16} y={156} s={0.55} c="#F6D5CD" d={0.8} />
    </svg>
  );
}

export function Petals() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {Array.from({ length: 22 }, (_, i) => (
        <span key={i} className="petal" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-i * 0.9}s`, animationDuration: `${8 + (i % 5) * 2}s`, scale: `${0.6 + (i % 4) * 0.2}` }} />
      ))}
    </div>
  );
}
