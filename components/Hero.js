'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { HERO, HERO_SLIDES, HERO_RETURN } from '@/lib/content';
import { src, srcSet } from '@/lib/images';
import { buildLouvres } from '@/lib/louvres';
import { useSite } from './SiteState';
import AvailabilityForm from './AvailabilityForm';

gsap.registerPlugin(useGSAP);

const HOLD = 6.5; // seconds each slide rests
const TURN = 1.15; // seconds one louvre takes to turn
const SPREAD = 0.75; // seconds between the first and the last louvre starting

// Hero: full-bleed slideshow with the timber louvre turn (lib/louvres.js).
// All four slides sit stacked inside ONE Ken-Burns wrapper. On a change the incoming slide
// becomes the base, covered by temporary slats showing the outgoing photo; the slats turn to
// their backs (the incoming photo) and are removed. Only transform and opacity animate.
export default function Hero() {
  const root = useRef(null);
  const { openBooking } = useSite();

  useGSAP(() => {
    const el = root.current;
    const zoom = el.querySelector('.hero-zoom');
    const slides = gsap.utils.toArray(el.querySelectorAll('.hero-slide'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cur = 0;
    let busy = false;
    let timer = null;
    let onScreen = true;
    let tl = null;
    let cleanup = null;

    slides.forEach((s, i) => gsap.set(s, { zIndex: i === 0 ? 1 : 0 }));
    if (!reduce) gsap.to(zoom, { scale: 1.035, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1, force3D: true });

    // slides 2-4 are fetched only after the page has loaded, so they never compete with it
    const loadRest = () => slides.forEach((s) => {
      const im = s.querySelector('img');
      if (im.dataset.src && !im.getAttribute('src')) { im.srcset = im.dataset.srcset; im.src = im.dataset.src; }
    });
    if (document.readyState === 'complete') loadRest(); else window.addEventListener('load', loadRest, { once: true });

    const schedule = () => {
      clearTimeout(timer);
      timer = setTimeout(change, HOLD * 1000);
    };

    async function change() {
      if (busy) return;
      if (!onScreen || document.hidden) { schedule(); return; }
      busy = true;
      const next = (cur + 1) % slides.length;
      const incoming = slides[next];
      const img = incoming.querySelector('img');
      loadRest();
      try { await img.decode(); } catch { /* already decoded or still loading: show it anyway */ }
      const pattern = next === 0 ? HERO_RETURN : HERO_SLIDES[next].louvre;
      const prev = slides[cur];

      const done = () => {
        gsap.set(prev, { zIndex: 0 });
        cur = next;
        busy = false;
        schedule();
      };

      if (reduce) {
        gsap.set(incoming, { zIndex: 2, opacity: 0 });
        tl = gsap.to(incoming, { opacity: 1, duration: 0.6, ease: 'power1.out', onComplete: () => { gsap.set(incoming, { zIndex: 1 }); done(); } });
        return;
      }

      const L = buildLouvres(zoom, prev.querySelector('img'), img, pattern);
      await L.ready;
      // slats (outgoing photo on their fronts) now cover the frame: swap the base underneath
      L.wrap.style.visibility = '';
      gsap.set(incoming, { zIndex: 1 });
      gsap.set(prev, { zIndex: 0 });
      const prop = L.axis === 'y' ? 'rotationY' : 'rotationX';
      tl = gsap.timeline({ onComplete: () => { L.wrap.remove(); done(); } });
      L.slats.forEach((sl) => {
        const at = sl.rank * SPREAD;
        tl.fromTo(sl.el, { [prop]: 0, transformPerspective: L.axis === 'y' ? 800 : 1400 }, { [prop]: 180 * (pattern.turn || 1), duration: TURN, ease: 'power2.inOut', immediateRender: true }, at)
          .to(sl.shades, { opacity: 0.42, duration: TURN / 2, ease: 'power1.in' }, at)
          .to(sl.shades, { opacity: 0, duration: TURN / 2, ease: 'power1.out' }, at + TURN / 2);
      });
      cleanup = () => L.wrap.remove();
    }

    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }, { threshold: 0.15 });
    io.observe(el);
    schedule();

    return () => {
      clearTimeout(timer);
      io.disconnect();
      window.removeEventListener('load', loadRest);
      tl?.kill();
      cleanup?.();
    };
  }, { scope: root });

  return (
    <section id="top" className="hero" ref={root} aria-label="Baliwood Bingin">
      <div className="hero-frame">
        <div className="hero-zoom">
          {HERO_SLIDES.map((s, i) => (
            <div className="hero-slide" key={s.src} aria-hidden={i === 0 ? undefined : 'true'}>
              {/* slides after the first wait for window load (see loadRest) */}
              <img
                src={i === 0 ? src(s.src, 1440) : undefined}
                srcSet={i === 0 ? srcSet(s.src) : undefined}
                data-src={i === 0 ? undefined : src(s.src, 1440)}
                data-srcset={i === 0 ? undefined : srcSet(s.src)}
                sizes="100vw"
                alt={i === 0 ? s.alt : ''}
                style={{ objectPosition: s.pos }}
                loading="eager"
                fetchPriority={i === 0 ? 'high' : 'low'}
                decoding="async"
                width="1920"
                height="1280"
              />
            </div>
          ))}
        </div>
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="hero-copy wrap">
        <h1>{HERO.title}</h1>
        <p className="lead">{HERO.lead}</p>
        <div className="btn-row">
          <button type="button" className="btn btn-sand" onClick={() => openBooking({ room: '' })}>Check availability</button>
          <a href="#villa" className="btn btn-ghost-light">Rent the villa</a>
        </div>
      </div>

      <div className="hero-bar wrap">
        <AvailabilityForm variant="bar" />
      </div>
    </section>
  );
}
