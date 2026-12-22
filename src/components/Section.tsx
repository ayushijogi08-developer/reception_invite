import type { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  children: ReactNode;
  backgroundImage?: string;
  /** Places a soft 70% navy backing behind content for readability over textured areas */
  withNavyBacking?: boolean;
  /** Renders an arched Art Deco gold hairline frame inside the section */
  archedFrame?: boolean;
  className?: string;
  contentClassName?: string;
}

export function Section({
  id,
  children,
  backgroundImage,
  withNavyBacking = false,
  archedFrame = false,
  className = '',
  contentClassName = '',
}: SectionProps) {
  return (
    <section
      id={id}
      className={[
        'relative flex min-h-[100svh] w-full flex-col items-center justify-center',
        'overflow-hidden bg-navy px-5 py-16',
        className,
      ].join(' ')}
    >
      {backgroundImage && (
        <img
          src={backgroundImage}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-85"
        />
      )}

      {archedFrame && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-t-[999px] border border-gold/45 outline outline-1 outline-gold/25 outline-offset-[-6px]"
        />
      )}

      <div
        className={[
          'relative z-10 flex w-full flex-col items-center text-center',
          withNavyBacking
            ? 'navy-text-backing rounded-deco border border-gold/30 px-6 py-10'
            : '',
          contentClassName,
        ].join(' ')}
      >
        {children}
      </div>
    </section>
  );
}
