'use client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { stepPolygon, CLOSED } from '@/lib/steps';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// One reveal per section, played once when it arrives (scroll or nav jump):
//   h2      lines rise out of a mask (SplitText, reverted afterwards for React)
//   text    supporting copy fades up in reading order
//   steps   photos uncover behind the site's terrace-step edge (the hero's shape language)
// The hero plays on load. Failsafe: anything on screen that has not played is played at 2s
// and after every scroll stop. Reduced motion: nothing is hidden or moved.
const SECTIONS = [
  { id: 'resort', text: ['.resort-lead', '.resort-text .facts-line', '.explorer li'], steps: [['.resort-frame', 'right', 4], ['.resort-inset', 'up', 3]] },
  { id: 'rooms', text: ['.split-head p', '.split-head .chips'], steps: [['.room-card', 'up', 3]] },
  { id: 'villa', text: ['.villa-lead', '.villa-price', '.villa-panel .facts-line', '.villa-panel .tabs', '.tab-panels', '.villa-panel .btn-row'], steps: [['.villa-strip li', 'down', 3]] },
  { id: 'wellness', text: ['.split-head p'], steps: [['.panel', 'up', 4]] },
  { id: 'bingin', text: ['.bingin-text > p', '.reviews'], steps: [['.tile-img', 'alt', 3]] },
  { id: 'stay', text: ['.stay-contact address', '.stay-main .tabs', '.stay-tabpanel:not([hidden])'], steps: [['.stay-photo', 'left', 4]] },
];

const splitLines = (el) => SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' });

function stepReveal(tl, el, pattern, at) {
  const proxy = { p: 0 };
  el.style.clipPath = CLOSED; // hidden until its section plays (failsafe plays it at 2s)
  tl.to(proxy, {
    p: 1,
    duration: 1.1,
    ease: 'power3.inOut',
    onUpdate: () => { el.style.clipPath = stepPolygon(proxy.p, pattern); },
    onComplete: () => { el.style.clipPath = ''; },
  }, at);
}

function sectionTimeline(section, cfg) {
  const q = (sel) => gsap.utils.toArray(section.querySelectorAll(sel));
  const tl = gsap.timeline({ paused: true });

  const h2 = section.querySelector('h2');
  const split = h2 ? splitLines(h2) : null;
  if (split) tl.from(split.lines, { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.1 }, 0);

  const text = (cfg.text || []).flatMap(q);
  if (text.length) tl.from(text, { opacity: 0, y: 20, duration: 0.7, ease: 'power3.out', stagger: 0.06, clearProps: 'transform,opacity' }, 0.15);

  (cfg.steps || []).forEach(([sel, dir, steps], g) => {
    q(sel).forEach((el, i) => {
      const d = dir === 'alt' ? (i % 2 ? 'down' : 'up') : dir;
      stepReveal(tl, el, { dir: d, steps, rise: 0.16 }, 0.2 + g * 0.15 + i * 0.08);
    });
  });

  if (split) tl.call(() => split.revert());
  return tl;
}

function heroIntro() {
  const hero = document.getElementById('top');
  if (!hero) return;
  const h1 = hero.querySelector('h1');
  const split = splitLines(h1);
  gsap.timeline({ delay: 0.15 })
    .set(h1, { opacity: 1 }, 0)
    .from(split.lines, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.12 }, 0)
    // fromTo: these start hidden by CSS (motion-ok), so a plain from() would animate to hidden
    .fromTo('.hero-copy .lead', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', clearProps: 'transform' }, 0.3)
    .fromTo('.hero-copy .btn-row', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform' }, 0.42)
    .fromTo('.hero-bar', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform' }, 0.55)
    .call(() => split.revert());
}

export default function Motion() {
  useGSAP(() => {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return undefined;
    let alive = true;
    let ctx = null;
    let t = 0;
    let idle = 0;
    const timelines = [];
    const played = new Set();

    const showVisible = () => {
      timelines.forEach(({ section, play }) => {
        const r = section.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.9 && r.bottom > 0) play();
      });
    };
    const onScroll = () => { clearTimeout(idle); idle = setTimeout(showVisible, 300); };

    document.fonts.ready.then(() => {
      if (!alive) return;
      ctx = gsap.context(() => {
        heroIntro();
        SECTIONS.forEach((cfg) => {
          const section = document.getElementById(cfg.id);
          if (!section) return;
          const tl = sectionTimeline(section, cfg);
          const play = () => { if (!played.has(tl)) { played.add(tl); tl.play(); } };
          timelines.push({ section, play });
          ScrollTrigger.create({ trigger: section, start: 'top 72%', once: true, onEnter: play });
        });
      });
      t = setTimeout(showVisible, 2000);
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('hashchange', showVisible);
    });

    return () => {
      alive = false;
      clearTimeout(t);
      clearTimeout(idle);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', showVisible);
      ctx?.revert();
    };
  });
  return null;
}
