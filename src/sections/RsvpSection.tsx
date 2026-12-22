import { Backdrop } from '../fx/Backdrop';
import { useRef, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { INVITE_IMAGES, INVITE_LINKS } from '../data/invite';
import { DecoButton } from '../components/DecoButton';
import { GoldDivider } from '../components/GoldDivider';
import { GoldText } from '../components/GoldText';
import { Reveal } from '../components/Reveal';

const MIN_GUESTS = 1;
const MAX_GUESTS = 6;

export default function RsvpSection() {
  const { content, isMarathi } = useLanguage();
  const { rsvp } = content;

  const [name, setName] = useState('');
  const [guests, setGuests] = useState(1);
  const [showError, setShowError] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const openWhatsApp = (accepted: boolean) => {
    const trimmed = name.trim();
    if (!trimmed) {
      setShowError(true);
      inputRef.current?.focus();
      return;
    }

    setShowError(false);
    const message = accepted
      ? rsvp.acceptMessageTemplate(trimmed, guests)
      : rsvp.declineMessageTemplate(trimmed);
    const url = `https://wa.me/${INVITE_LINKS.whatsappNumber}?text=${encodeURIComponent(
      message,
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="rsvp"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-navy px-4 py-20"
    >
      <Backdrop src={INVITE_IMAGES.emeraldFrameBackdrop} />

      <div className="navy-text-backing relative z-10 flex w-full flex-col items-center gap-5 rounded-deco border border-gold bg-navy/85 px-6 py-10 text-center outline outline-1 outline-gold/55 outline-offset-[-6px]">
        <Reveal index={0}>
          <GoldText
            as="h2"
            className={
              isMarathi
                ? 'lang-mr text-2xl'
                : 'font-display text-base uppercase tracking-[0.18em]'
            }
          >
            {rsvp.heading}
          </GoldText>
        </Reveal>

        <Reveal index={1} className="w-full max-w-[180px]">
          <GoldDivider />
        </Reveal>

        <Reveal index={2}>
          <p
            className={
              isMarathi
                ? 'lang-mr text-base text-ivory/90'
                : 'text-base text-ivory/90'
            }
          >
            {rsvp.note}
          </p>
        </Reveal>

        {/* Name field */}
        <Reveal index={3} className="w-full text-left">
          <label
            htmlFor="rsvp-guest-name"
            className={[
              'mb-2 block text-gold-light',
              isMarathi
                ? 'lang-mr text-sm'
                : 'font-display text-xs uppercase tracking-[0.18em]',
            ].join(' ')}
          >
            {rsvp.nameLabel}
          </label>
          <input
            ref={inputRef}
            id="rsvp-guest-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (showError && e.target.value.trim()) {
                setShowError(false);
              }
            }}
            placeholder={rsvp.namePlaceholder}
            aria-invalid={showError}
            aria-describedby={showError ? 'rsvp-name-error' : undefined}
            className={[
              'min-h-[48px] w-full rounded-deco border bg-navy/90 px-4 py-2.5 text-base text-ivory placeholder:text-ivory/45',
              'focus:border-gold-light focus:outline-none',
              showError ? 'border-wine' : 'border-gold/70',
              isMarathi ? 'lang-mr' : 'font-body',
            ].join(' ')}
          />
          {showError && (
            <p
              id="rsvp-name-error"
              role="alert"
              className={[
                'mt-1.5 text-sm text-gold-light',
                isMarathi ? 'lang-mr' : '',
              ].join(' ')}
            >
              {rsvp.nameRequiredError}
            </p>
          )}
        </Reveal>

        {/* Guest counter 1 to 6 */}
        <Reveal index={4} className="flex w-full flex-col items-center gap-2.5">
          <span
            className={
              isMarathi
                ? 'lang-mr text-sm text-gold-light'
                : 'font-display text-xs uppercase tracking-[0.18em] text-gold-light'
            }
          >
            {rsvp.guestsLabel}
          </span>
          <div className="flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => setGuests((g) => Math.max(MIN_GUESTS, g - 1))}
              disabled={guests <= MIN_GUESTS}
              aria-label="Decrease guests"
              className="inline-flex h-12 w-12 min-h-[48px] min-w-[48px] items-center justify-center rounded-deco border border-gold bg-navy/90 text-gold-light outline outline-1 outline-gold/45 outline-offset-[-4px] transition-opacity disabled:opacity-40"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>

            <span
              aria-live="polite"
              className="gold-text-gradient min-w-[2ch] font-display text-2xl font-semibold tabular-nums"
            >
              {guests}
            </span>

            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))}
              disabled={guests >= MAX_GUESTS}
              aria-label="Increase guests"
              className="inline-flex h-12 w-12 min-h-[48px] min-w-[48px] items-center justify-center rounded-deco border border-gold bg-navy/90 text-gold-light outline outline-1 outline-gold/45 outline-offset-[-4px] transition-opacity disabled:opacity-40"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        {/* Joyfully Accept & Regretfully Decline */}
        <Reveal index={5} className="flex w-full flex-col gap-3 pt-2">
          <DecoButton onClick={() => openWhatsApp(true)}>
            {rsvp.acceptCta}
          </DecoButton>
          <DecoButton variant="secondary" onClick={() => openWhatsApp(false)}>
            {rsvp.declineCta}
          </DecoButton>
        </Reveal>
      </div>
    </section>
  );
}
