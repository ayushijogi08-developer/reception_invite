import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { Text } from './invite';

const HEART = 'M130 225C60 175 10 135 10 80 10 40 40 15 72 15c28 0 48 17 58 36 10-19 30-36 58-36 32 0 62 25 62 65 0 55-50 95-120 145Z';

export function Scratch({ t, onDone }: { t: Text; onDone: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const moves = useRef(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const c = ref.current!.getContext('2d')!;
    const g = c.createLinearGradient(0, 0, 260, 240);
    g.addColorStop(0, '#b8913f'); g.addColorStop(0.5, '#fbeeb8'); g.addColorStop(1, '#c29b48');
    c.fillStyle = g; c.fill(new Path2D(HEART));
    c.fillStyle = '#5B4038'; c.font = '600 20px serif'; c.textAlign = 'center'; c.fillText(t.scratch, 130, 110);
  }, [t]);
  const finish = () => { if (!done) { setDone(true); onDone(); } };
  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!e.buttons && e.pointerType === 'mouse') return;
    const el = ref.current!, b = el.getBoundingClientRect(), c = el.getContext('2d')!;
    c.globalCompositeOperation = 'destination-out';
    c.beginPath(); c.arc(((e.clientX - b.left) * 260) / b.width, ((e.clientY - b.top) * 240) / b.height, 24, 0, 7); c.fill();
    if (++moves.current > 35) finish();
  };
  return (
    <div className="relative mx-auto h-[240px] w-[260px]">
      <svg viewBox="0 0 260 240" className="absolute inset-0"><path d={HEART} fill="#C9707A" /></svg>
      <div className="absolute inset-x-0 top-16 text-white"><p className="font-head text-xl">{t.date}</p><p className="font-script text-3xl">{t.day}</p></div>
      <canvas ref={ref} width={260} height={240} tabIndex={0} role="button" aria-label={t.scratch} onPointerDown={move} onPointerMove={move} onKeyDown={(e) => e.key === 'Enter' && finish()}
        className={`absolute inset-0 touch-none transition-opacity duration-700 ${done ? 'pointer-events-none opacity-0' : 'beat'}`} />
    </div>
  );
}
