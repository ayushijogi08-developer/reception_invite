import { useLanguage } from '../context/LanguageContext';

/** Endless gold ribbon between sections. */
export function Ribbon({ reverse = false }: { reverse?: boolean }) {
  const { content, isMarathi } = useLanguage();
  const { groom, bride, eyebrow, date } = content.hero;
  const line = `✦ ${groom} & ${bride} ✦ ${eyebrow} ✦ ${date} `;
  return (
    <div aria-hidden="true" className="relative z-20 overflow-hidden border-y border-gold/60 bg-wine py-2">
      <div className={`fx-marquee ${reverse ? 'fx-reverse' : ''} ${isMarathi ? 'lang-mr text-sm' : 'font-display text-xs uppercase tracking-deco'} text-gold-light`}>
        {[0, 1].map((n) => (
          <span key={n} className="whitespace-nowrap pr-1">{line.repeat(2)}</span>
        ))}
      </div>
    </div>
  );
}
