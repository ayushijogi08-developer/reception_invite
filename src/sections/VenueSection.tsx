import { Backdrop } from '../fx/Backdrop';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarPlus, ExternalLink, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { INVITE_IMAGES, INVITE_LINKS } from '../data/invite';
import { DecoButton } from '../components/DecoButton';
import { GoldDivider } from '../components/GoldDivider';
import { GoldText } from '../components/GoldText';
import { Reveal } from '../components/Reveal';

const SOIREE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function VenueSection() {
  const { content, isMarathi } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const { venueSection } = content;

  const handleDownloadIcs = () => {
    const location = `${venueSection.name}, ${venueSection.address}, ${venueSection.city}`;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//The Midnight Soiree//Reception Invite//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:midnight-soiree-${venueSection.icsStartUtc}@reception`,
      `DTSTAMP:${venueSection.icsStartUtc}`,
      `DTSTART:${venueSection.icsStartUtc}`,
      `DTEND:${venueSection.icsEndUtc}`,
      `SUMMARY:${venueSection.icsTitle}`,
      `DESCRIPTION:${venueSection.icsDescription}`,
      `LOCATION:${location}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'reception-invitation.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const swatches = [
    { key: 'navy', hex: '#0B1426', label: venueSection.swatchLabels.navy },
    { key: 'emerald', hex: '#0F3B34', label: venueSection.swatchLabels.emerald },
    { key: 'wine', hex: '#5B1E2D', label: venueSection.swatchLabels.wine },
  ];

  return (
    <section
      id="venue"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-navy px-4 pb-36 pt-20"
    >
      {/* Background: bg-venue */}
      <Backdrop src={INVITE_IMAGES.entranceStairsNight} />

      {/* Venue & Dress Code Card */}
      <div className="navy-text-backing relative z-10 flex w-full flex-col items-center gap-5 rounded-deco border border-gold/35 px-6 py-9 text-center">
        <Reveal index={0}>
          <GoldText
            as="h2"
            className={
              isMarathi
                ? 'lang-mr text-2xl'
                : 'font-display text-base uppercase tracking-[0.18em]'
            }
          >
            {venueSection.heading}
          </GoldText>
        </Reveal>

        <Reveal index={1} className="w-full max-w-[180px]">
          <GoldDivider />
        </Reveal>

        <Reveal index={2}>
          <div className="space-y-1">
            <p
              className={
                isMarathi
                  ? 'lang-mr text-xl text-gold-light'
                  : 'font-display text-base uppercase tracking-[0.18em] text-gold-light'
              }
            >
              {venueSection.name}
            </p>
            <p className={isMarathi ? 'lang-mr text-base' : 'text-lg text-ivory'}>
              {venueSection.address}
            </p>
            <p className={isMarathi ? 'lang-mr text-base' : 'text-base text-ivory/90'}>
              {venueSection.city}
            </p>
          </div>
        </Reveal>

        {/* Maps & Calendar Buttons */}
        <Reveal index={3} className="flex w-full flex-col gap-3 pt-1">
          <DecoButton
            href={INVITE_LINKS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin className="h-4 w-4 text-gold-light" aria-hidden="true" />
            <span>{venueSection.mapCta}</span>
          </DecoButton>

          <DecoButton variant="secondary" onClick={handleDownloadIcs}>
            <CalendarPlus className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>{venueSection.icsCta}</span>
          </DecoButton>

          <div className="space-y-1.5 pt-1 text-center">
            <p
              className={
                isMarathi
                  ? 'lang-mr text-sm text-ivory/80'
                  : 'text-sm text-ivory/80'
              }
            >
              {venueSection.inAppNote}
            </p>
            <a
              href={INVITE_LINKS.calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={[
                'inline-flex min-h-[48px] items-center justify-center gap-1.5 px-3 text-gold-light underline decoration-gold/60 underline-offset-4 transition-opacity hover:opacity-85',
                isMarathi
                  ? 'lang-mr text-sm'
                  : 'font-display text-xs uppercase tracking-[0.14em]',
              ].join(' ')}
            >
              <span>{venueSection.googleCalendarCta}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal index={4} className="w-full max-w-[180px]">
          <GoldDivider />
        </Reveal>

        {/* Dress Code + 3 colour swatches scaling in one by one */}
        <Reveal index={5} className="flex w-full flex-col items-center gap-3">
          <p
            className={
              isMarathi
                ? 'lang-mr text-sm text-gold-light'
                : 'font-display text-xs uppercase tracking-[0.18em] text-gold-light'
            }
          >
            {venueSection.dressCodeLabel}
          </p>
          <p className={isMarathi ? 'lang-mr text-base' : 'text-lg text-ivory'}>
            {venueSection.dressCode}
          </p>

          <div className="mt-1 flex items-center justify-center gap-6">
            {swatches.map((swatch, idx) => (
              <motion.div
                key={swatch.key}
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { scale: 0, opacity: 0 }
                }
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: prefersReducedMotion ? 0.4 : 0.65,
                  delay: idx * 0.18,
                  ease: SOIREE_EASE,
                }}
                className="flex flex-col items-center gap-1.5"
              >
                <span
                  aria-label={swatch.label}
                  style={{ backgroundColor: swatch.hex }}
                  className="h-10 w-10 rounded-full border border-gold outline outline-1 outline-gold/50 outline-offset-[-3px]"
                />
                <span
                  className={
                    isMarathi
                      ? 'lang-mr text-xs text-ivory/85'
                      : 'font-display text-[10px] uppercase tracking-[0.14em] text-ivory/85'
                  }
                >
                  {swatch.label}
                </span>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Florals at bottom-right corner, clear of all text */}
      <img
        src={INVITE_IMAGES.floralArrangement}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute -bottom-2 -right-2 z-[5] w-48 max-w-[46%] object-contain opacity-95 drop-shadow-[0_8px_20px_rgba(0,0,0,0.65)]"
      />
    </section>
  );
}
