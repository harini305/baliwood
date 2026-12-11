'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// The original gold B logo, uncovered along its own ribbon: three thick mask strokes follow
// the stem, the upper bowl and the lower bowl, drawn in the order a hand would write it.
// When the draw ends the mask is dropped so every pixel of the original logo shows.
const PATHS = [
  'M115 140 L115 335',
  'M86 58 H255 C340 58 398 120 398 200 C398 275 345 300 290 312 C215 330 150 365 125 440 L115 600',
  'M384 340 C452 395 496 450 496 520 C496 615 420 690 320 690 H86',
];

export default function DrawnB({ className = '' }) {
  const root = useRef(null);

  useGSAP(() => {
    const el = root.current;
    const strokes = el.querySelectorAll('.b-stroke');
    const full = el.querySelector('.b-full');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(full, { opacity: 1 });
      return;
    }
    gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 1 });
    const tl = gsap.timeline({ paused: true })
      .to(strokes, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut', stagger: 0.55 })
      .to(full, { opacity: 1, duration: 0.3, ease: 'power1.out' }, '-=0.1');
    ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => tl.play() });
    const t = setTimeout(() => tl.play(), 2500); // failsafe: never stays empty
    return () => clearTimeout(t);
  }, { scope: root });

  return (
    <svg ref={root} className={`drawn-b ${className}`} viewBox="0 0 538 750" role="img" aria-label="Baliwood Bingin">
      <defs>
        <mask id="b-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="538" height="750">
          {PATHS.map((d) => (
            <path key={d} className="b-stroke" d={d} pathLength="1" fill="none" stroke="#fff" strokeWidth="96" strokeLinecap="round" strokeLinejoin="round" />
          ))}
        </mask>
      </defs>
      <image href="/images/logo-b-160.webp" width="538" height="750" mask="url(#b-mask)" />
      <image className="b-full" href="/images/logo-b-160.webp" width="538" height="750" opacity="0" />
    </svg>
  );
}
