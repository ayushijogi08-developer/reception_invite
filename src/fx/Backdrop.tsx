const STARS = [[8, 12], [86, 9], [18, 34], [92, 41], [6, 63], [80, 70], [30, 88], [66, 94], [52, 5], [95, 85]];

/** Living background: slow camera drift, turning Art Deco sunburst, sweeping light beams, twinkles. */
export function Backdrop({ src, eager = false }: { src: string; eager?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <img src={src} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" className="fx-kenburns h-full w-full object-cover opacity-90" />
      <div className="fx-sunburst" />
      <div className="fx-beam fx-beam-l" />
      <div className="fx-beam fx-beam-r" />
      {STARS.map(([x, y], i) => (
        <span key={i} className="fx-twinkle" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.37}s` }} />
      ))}
    </div>
  );
}
