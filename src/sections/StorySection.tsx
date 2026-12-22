import { Backdrop } from '../fx/Backdrop';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { INVITE_IMAGES } from '../data/invite';
import { GoldDivider } from '../components/GoldDivider';
import { GoldText } from '../components/GoldText';
import { Reveal } from '../components/Reveal';

gsap.registerPlugin(ScrollTrigger);

export default function StorySection() {
  const { content, isMarathi } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [missingPhotos, setMissingPhotos] = useState<Record<string, boolean>>({});

  const { invitation, story } = content;

  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      frameRefs.current.forEach((frameEl, idx) => {
        if (!frameEl) return;

        const photoEl = frameEl.querySelector<HTMLElement>('[data-story-photo]');
        const captionEl = frameEl.querySelector<HTMLElement>('[data-story-caption]');

        if (prefersReducedMotion) {
          gsap.set(frameEl, { opacity: 0 });
          if (captionEl) gsap.set(captionEl, { opacity: 0 });

          gsap
            .timeline({
              scrollTrigger: {
                trigger: frameEl,
                start: 'top 82%',
                once: true,
              },
            })
            .to(frameEl, { opacity: 1, duration: 0.6, ease: 'power2.out' })
            .to(
              captionEl,
              { opacity: 1, duration: 0.5, ease: 'power2.out' },
              '-=0.25',
            );
          return;
        }

        const startRotation = idx % 2 === 0 ? -2 : 2;

        gsap.set(frameEl, {
          y: 40,
          opacity: 0,
          rotation: startRotation,
        });
        if (photoEl) {
          gsap.set(photoEl, { scale: 1.12 });
        }
        if (captionEl) {
          gsap.set(captionEl, { y: 16, opacity: 0 });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: frameEl,
            start: 'top 80%',
            once: true,
          },
        });

        tl.to(frameEl, {
          y: 0,
          opacity: 1,
          rotation: 0,
          duration: 0.95,
          ease: 'power3.out',
        });

        if (photoEl) {
          tl.to(
            photoEl,
            {
              scale: 1,
              duration: 1.05,
              ease: 'power3.out',
            },
            '<0.1',
          );
        }

        if (captionEl) {
          tl.to(
            captionEl,
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: 'power3.out',
            },
            '-=0.45',
          );
        }
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative flex min-h-[100svh] w-full flex-col items-center overflow-hidden bg-navy px-4 py-20"
    >
      {/* Background: bg-story */}
      <Backdrop src={INVITE_IMAGES.emeraldFrameBackdrop} />

      {/* Family invitation message between two gold dividers, with corner.webp mirrored in 4 corners */}
      <div className="navy-text-backing relative z-10 flex w-full flex-col items-center gap-5 rounded-deco border border-gold/35 px-7 py-12 text-center">
        <img
          src={INVITE_IMAGES.decoCorner}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-1.5 top-1.5 h-12 w-auto opacity-85 sm:h-14"
        />
        <img
          src={INVITE_IMAGES.decoCorner}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-1.5 top-1.5 h-12 w-auto -scale-x-100 opacity-85 sm:h-14"
        />
        <img
          src={INVITE_IMAGES.decoCorner}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 left-1.5 h-12 w-auto -scale-y-100 opacity-85 sm:h-14"
        />
        <img
          src={INVITE_IMAGES.decoCorner}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 right-1.5 h-12 w-auto -scale-x-100 -scale-y-100 opacity-85 sm:h-14"
        />

        <Reveal index={0} className="w-full max-w-[200px]">
          <GoldDivider />
        </Reveal>

        <Reveal index={1}>
          <GoldText
            as="h2"
            className={
              isMarathi
                ? 'lang-mr text-2xl'
                : 'font-display text-base uppercase tracking-[0.18em]'
            }
          >
            {invitation.heading}
          </GoldText>
        </Reveal>

        <Reveal index={2}>
          <p
            className={
              isMarathi
                ? 'lang-mr text-base text-gold-light'
                : 'font-display text-xs uppercase tracking-[0.18em] text-gold-light'
            }
          >
            {invitation.hosts}
          </p>
        </Reveal>

        <Reveal index={3}>
          <p
            className={
              isMarathi
                ? 'lang-mr text-base leading-relaxed text-ivory'
                : 'text-lg leading-relaxed text-ivory'
            }
          >
            {invitation.message}
          </p>
        </Reveal>

        <Reveal index={4}>
          <p
            className={
              isMarathi
                ? 'lang-mr text-base text-gold-light/90'
                : 'text-base italic text-gold-light/90'
            }
          >
            {invitation.familyNote}
          </p>
        </Reveal>

        <Reveal index={5} className="w-full max-w-[200px]">
          <GoldDivider />
        </Reveal>
      </div>

      {/* Three stacked arch photo frames */}
      <div className="relative z-10 mt-14 flex w-full flex-col items-center gap-12">
        {story.frames.map((frame, index) => {
          const isMissing = Boolean(missingPhotos[frame.id]);
          return (
            <div
              key={frame.id}
              ref={(el) => {
                frameRefs.current[index] = el;
              }}
              className="flex w-full max-w-[300px] flex-col items-center"
            >
              {/* Arch frame + clipped photo behind */}
              <div className="relative aspect-[9/16] w-full">
                {/* Photo clipped to the arch opening behind the frame */}
                <div className="absolute inset-x-[13%] bottom-[17%] top-[16%] overflow-hidden rounded-t-[999px] bg-gradient-to-b from-emerald/45 via-navy to-navy">
                  {!isMissing ? (
                    <img
                      data-story-photo
                      src={frame.photo}
                      alt={`${frame.title} — ${frame.subtitle}`}
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setMissingPhotos((prev) => ({
                          ...prev,
                          [frame.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover object-center will-change-transform"
                    />
                  ) : (
                    <div
                      data-story-photo
                      className="flex h-full w-full items-center justify-center p-6 text-center"
                    >
                      <span className="fx-float flex flex-col items-center gap-2">
                        <span className="gold-text-gradient px-2 font-script text-5xl leading-normal">
                          {content.hero.groom.charAt(0)} &amp; {content.hero.bride.charAt(0)}
                        </span>
                        <span className="fx-diamond h-2.5 w-2.5 bg-gold" />
                      </span>
                    </div>
                  )}
                </div>

                {/* Arch Art Deco frame overlay */}
                <img
                  src={INVITE_IMAGES.archFrame}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none relative z-10 h-full w-full object-contain"
                />
              </div>

              {/* Caption */}
              <div
                data-story-caption
                className="navy-text-backing -mt-6 flex flex-col items-center gap-1 rounded-deco border border-gold/30 px-6 py-3 text-center"
              >
                <GoldText
                  as="h3"
                  className={
                    isMarathi
                      ? 'lang-mr text-xl'
                      : 'font-display text-sm uppercase tracking-[0.18em]'
                  }
                >
                  {frame.title}
                </GoldText>
                <p
                  className={
                    isMarathi
                      ? 'lang-mr text-base text-ivory/90'
                      : 'text-base italic text-ivory/90'
                  }
                >
                  {frame.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
