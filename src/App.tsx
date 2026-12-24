import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { DATE, LINKS, PHOTOS, TEXT } from './invite';
import { Art, Petals } from './decor';
import { Scratch } from './Scratch';

const rise = { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } } as const;
const btn = 'shine relative block overflow-hidden rounded-full border border-gold px-7 py-3 font-head text-sm';

function Section({ art, children, bare = false }: { art: string; children: ReactNode; bare?: boolean }) {
  return (
    <section className={`relative flex h-[100svh] min-h-[100dvh] snap-start flex-col items-center overflow-hidden text-center ${bare ? '' : 'justify-center px-10 py-14'}`}>
      <Art name={art} wide className="inset-0 h-full w-full object-cover" />
      <motion.div {...rise} className={bare ? 'relative flex h-full w-full flex-col items-center px-6 pb-[9svh] pt-[13svh]' : 'relative flex w-full flex-col items-center lg:max-w-4xl'}>{children}</motion.div>
    </section>
  );
}
const Title = ({ children }: { children: ReactNode }) => <motion.h2 {...rise} className="gold mb-5 px-4 py-2 font-script text-[min(15vw,7svh)] leading-normal">{children}</motion.h2>;

const fx = (i: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.2 + i * 0.35, duration: 1 } });

function Logo({ mono }: { mono: string }) {
  const [ok, setOk] = useState(true);
  return (
    <motion.div animate={{ scale: [1, 1.03, 1] }} transition={{ repeat: Infinity, duration: 4 }}
      className={`relative flex h-[23svh] w-[23svh] items-center justify-center ${ok ? '' : 'rounded-full border-4 border-double border-gold bg-ivory shadow-lg'}`}>
      {ok ? <img src="/art/logo-wreath.webp" alt={mono} onError={() => setOk(false)} className="absolute inset-0 h-full w-full object-contain drop-shadow-lg" />
        : <span className="gold font-script text-[min(7vw,3.3svh)] leading-none">{mono}</span>}
    </motion.div>
  );
}

export default function App() {
  const [lang, setLang] = useState<'en' | 'mr'>('en');
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);
  const [shown, setShown] = useState(false);
  const [muted, setMuted] = useState(false);
  const [burst, setBurst] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [slide, setSlide] = useState(0);
  const audio = useRef<HTMLAudioElement>(null);
  const t = TEXT[lang];
  useEffect(() => {
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    const back = () => window.scrollTo(0, 0);
    window.addEventListener('pageshow', back);
    return () => window.removeEventListener('pageshow', back);
  }, []);
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  useEffect(() => { document.body.style.overflow = gone ? '' : 'hidden'; }, [gone]);
  const s = Math.max(0, Math.floor((+new Date(DATE) - now) / 1000));
  const count = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  const start = () => { window.scrollTo(0, 0); setOpen(true); void audio.current?.play().catch(() => { }); setTimeout(() => setShown(true), 1000); setTimeout(() => setGone(true), 3400); };
  const monogram = `${t.groom.charAt(0)} & ${t.bride.charAt(0)}`;

  return (
    <MotionConfig reducedMotion="user">
      <img aria-hidden="true" src="/art/bg-soft.webp" alt="" className="pointer-events-none fixed inset-0 -z-10 hidden h-full w-full scale-110 object-cover opacity-70 blur-2xl lg:block" />
      <audio ref={audio} src="/audio/midnight-soiree.mp3" loop muted={muted} />
      <button onClick={() => setLang(lang === 'en' ? 'mr' : 'en')} className="fixed right-3 top-3 z-50 rounded-full border border-gold bg-ivory px-4 py-2 text-sm">{t.lang}</button>
      {open && <button aria-label="Mute" onClick={() => setMuted(!muted)} className="fixed bottom-3 right-3 z-50 h-11 w-11 rounded-full border border-gold bg-ivory text-xl">{muted ? '♪̸' : '♫'}</button>}
      {open && <Petals />}

      {!gone && (
        <button onClick={start} disabled={open} className={`fixed inset-y-0 left-0 right-0 z-40 mx-auto w-full transition-opacity duration-[1300ms] [perspective:1400px] ${open ? 'opacity-0 delay-[1800ms]' : ''}`}>
          {(['left', 'right'] as const).map((side) => (
            <motion.div key={side} animate={{ rotateY: open ? (side === 'left' ? -105 : 105) : 0 }} transition={{ duration: 2.6, ease: [0.65, 0, 0.35, 1] }}
              style={{ transformOrigin: side }} className={`door absolute inset-y-0 w-1/2 overflow-hidden ${side === 'left' ? 'left-0 border-r-4' : 'right-0 border-l-4'} border-gold`}>
              <Art name="door-left" wide className={`inset-0 h-full w-full object-cover ${side === 'right' ? '-scale-x-100' : ''}`} />
            </motion.div>
          ))}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {!open && <><span aria-hidden="true" className="seal-ring" /><span aria-hidden="true" className="seal-ring" style={{ animationDelay: '1.3s' }} /></>}
            <motion.div animate={open ? { scale: 2, opacity: 0, rotate: 30 } : { scale: [1, 1.05, 1] }} transition={open ? { duration: 0.7 } : { duration: 2.4, repeat: Infinity }}
              className="relative flex h-48 w-48 items-center justify-center rounded-full border-[3px] border-gold bg-ivory shadow-[0_12px_40px_rgba(122,46,69,0.25)]">
              <span aria-hidden="true" className="absolute inset-2 rounded-full border border-gold/60" />
              <span className="relative flex flex-col items-center">
                <span className="gold px-4 pb-1 font-script text-[2.3rem] leading-normal">{monogram}</span>
                <span aria-hidden="true" className="my-1.5 flex items-center gap-1.5"><i className="h-px w-8 bg-gold" /><i className="h-1.5 w-1.5 rotate-45 bg-gold" /><i className="h-px w-8 bg-gold" /></span>
                <span className={`mt-1 text-sm font-semibold text-plum ${lang === 'en' ? 'uppercase tracking-[0.22em] text-xs' : ''}`}>{t.open}</span>
              </span>
            </motion.div>
          </div>
        </button>
      )}

      <main key={lang} className="mx-auto w-full overflow-x-clip bg-ivory shadow-[0_0_80px_rgba(122,46,69,0.3)]">
        <Section art="bg-hero" bare>
          {shown && (
            <>
              <motion.div {...fx(0)}><Logo mono={monogram} /></motion.div>
              <motion.p {...fx(1)} className="mt-[1svh] font-head text-xs uppercase tracking-[0.35em] text-plum">{t.kicker}</motion.p>
              <motion.p {...fx(2)} className="gold mt-1 font-script text-[min(15vw,6.8svh)] leading-[1.2]">{t.groom}</motion.p>
              <motion.p {...fx(3)} className="font-script text-2xl leading-none text-rose">&amp;</motion.p>
              <motion.p {...fx(4)} className="gold font-script text-[min(15vw,6.8svh)] leading-[1.2]">{t.bride}</motion.p>
              <motion.p {...fx(5)} style={{ textShadow: '0 0 14px #FFF9F1, 0 0 6px #FFF9F1' }} className="mt-[1svh] max-w-[13.5rem] text-base leading-snug text-cocoa">{t.invite}</motion.p>
              <motion.div {...fx(6)} className="mt-auto">
                <img src="/art/couple.webp" alt="" onError={(e) => (e.currentTarget.hidden = true)} className="fx-float h-[24svh] w-auto object-contain drop-shadow-xl" />
              </motion.div>
            </>
          )}
        </Section>

        <Section art="bg-soft">
          <Title>{t.save}</Title>
          <Scratch key={lang} t={t} onDone={() => setBurst(true)} />
          <AnimatePresence>{burst && Array.from({ length: 30 }, (_, i) => (
            <motion.span key={i} initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: Math.cos(i) * (90 + i * 4), y: Math.sin(i) * (90 + i * 4), opacity: 0, rotate: 300 }} transition={{ duration: 1.8 }}
              className="absolute left-1/2 top-1/2 h-3 w-2 rounded-full bg-rose" />
          ))}</AnimatePresence>
          <div className="mt-5 grid w-full grid-cols-4 gap-2 lg:max-w-md">
            {count.map((v, i) => (
              <div key={i} className="rounded-xl border border-gold/50 bg-white py-2">
                <motion.p key={v} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-head text-2xl text-plum">{v}</motion.p>
                <p className="text-xs">{t.units[i]}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section art="bg-soft">
          <Title>{t.evening}</Title>
          <p className="mb-5 text-lg italic">{t.note}</p>
          <div className="relative mx-auto w-full max-w-[21rem] text-left">
            <div className="absolute bottom-2 left-[6.25rem] top-2 w-px bg-gold/60" />
            {t.events.map(([time, what], i) => (
              <motion.div key={what} initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.12 }}
                className="relative flex items-center gap-6 py-[1.9svh]">
                <p className="w-[5.5rem] shrink-0 text-right font-head text-base text-plum">{time}</p>
                <span className="absolute left-[6.25rem] h-3 w-3 -translate-x-1/2 rotate-45 border border-gold bg-ivory" />
                <p className="pl-1 font-head text-xl leading-tight">{what}</p>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section art="bg-soft">
          <Title>{t.moments}</Title>
          <div onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / (e.currentTarget.clientWidth * 0.78)))}
            className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden px-[11%] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
            {PHOTOS.map((p, i) => (
              <motion.figure key={p} {...rise} className="w-[78%] shrink-0 snap-center lg:w-full">
                <div className="relative h-[40svh] overflow-hidden rounded-t-full border-4 border-double border-gold bg-blush">
                  <span className="gold absolute inset-x-0 top-1/3 font-script text-5xl">{monogram}</span>
                  <img src={`/photos/${p}.webp`} alt={t.captions[i]![0]} onError={(e) => (e.currentTarget.hidden = true)} className="relative h-full w-full object-cover" />
                </div>
                <figcaption className="mt-3">
                  <p className="font-head text-sm uppercase tracking-[0.25em] text-plum">{t.captions[i]![0]}</p>
                  <p className="text-lg italic">{t.captions[i]![1]}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 lg:hidden" aria-hidden="true">
            {PHOTOS.map((p, i) => <span key={p} className={`h-2 rounded-full bg-gold transition-all duration-500 ${i === slide ? 'w-6' : 'w-2 opacity-40'}`} />)}
          </div>
          <motion.p animate={{ x: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} className="mt-2 font-head text-xs uppercase tracking-[0.3em] text-plum lg:hidden">{t.swipe} →</motion.p>
        </Section>

        <Section art="bg-hero">
          <Title>{t.venueTitle}</Title>
          <div className="mx-auto mb-[3svh] flex max-w-[15rem] flex-col items-center" style={{ textShadow: '0 0 14px #FFF9F1, 0 0 6px #FFF9F1' }}>
            <p className="font-head text-[min(8vw,3.6svh)] leading-tight text-plum">{t.venue}</p>
            <span className="my-2 h-px w-16 bg-gold" />
            <p className="text-xl font-semibold leading-snug">{t.city}</p>
          </div>
          <a className={`${btn} mb-3 w-56 bg-plum text-white`} href={LINKS.maps} target="_blank" rel="noreferrer">{t.map}</a>
          <a className={`${btn} w-56 bg-white`} href={LINKS.calendar} target="_blank" rel="noreferrer">{t.cal}</a>
        </Section>

        <Section art="bg-hero">
          <div className="flex max-w-[15rem] flex-col items-center" style={{ textShadow: '0 0 14px #FFF9F1, 0 0 6px #FFF9F1' }}>
            <Title>{t.thanks}</Title>
            <p className="text-xl font-semibold leading-snug">{t.closing}</p>
            <div className="my-[1.5svh] flex w-full items-center gap-2" aria-hidden="true">
              <span className="h-px flex-1 bg-gold" />
              <span className="h-2 w-2 rotate-45 border border-gold bg-ivory" />
              <span className="h-px flex-1 bg-gold" />
            </div>
            <p className="gold font-script text-[min(14vw,5.4svh)] leading-[1.2]">{t.groom}</p>
            <p className="font-script text-2xl leading-none text-rose">&amp;</p>
            <p className="gold font-script text-[min(14vw,5.4svh)] leading-[1.2]">{t.bride}</p>
            <p className="mt-[1svh] font-head text-xs uppercase tracking-[0.3em] text-plum">{t.date}</p>
          </div>
        </Section>
      </main>
    </MotionConfig>
  );
}
