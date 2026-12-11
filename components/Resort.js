'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { RESORT } from '@/lib/content';
import { src, srcSet } from '@/lib/images';
import { stepPolygon, CLOSED } from '@/lib/steps';

// Facility explorer: hovering, focusing or tapping a row swaps the big photo with a short
// 3-step echo of the hero's terrace-step reveal. Rapid changes retarget: a running echo is
// finished instantly before the next starts, so frames never stack.
export default function Resort() {
  const [active, setActive] = useState(0);
  const frame = useRef(null);
  const tween = useRef(null);

  const show = (i) => {
    if (i === active) return;
    const layers = frame.current?.querySelectorAll('.resort-layer');
    if (!layers) { setActive(i); return; }
    tween.current?.progress(1);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const incoming = layers[i];
    layers.forEach((l, k) => { l.style.zIndex = k === active ? 1 : 0; });
    incoming.style.zIndex = 2;
    if (reduce) {
      gsap.fromTo(incoming, { opacity: 0 }, { opacity: 1, duration: 0.25, clearProps: 'opacity' });
    } else {
      const proxy = { p: 0 };
      const pattern = { dir: i > active ? 'right' : 'left', steps: 3, rise: 0.18 };
      incoming.style.clipPath = CLOSED;
      tween.current = gsap.to(proxy, {
        p: 1,
        duration: 0.6,
        ease: 'power3.out',
        onUpdate: () => { incoming.style.clipPath = stepPolygon(proxy.p, pattern); },
        onComplete: () => { incoming.style.clipPath = 'none'; },
      });
    }
    setActive(i);
  };

  return (
    <section id="resort" className="screen resort">
      <div className="resort-grid wrap">
        <div className="resort-text">
          <h2>{RESORT.title}</h2>
          <p className="resort-lead">{RESORT.text}</p>
          <p className="facts-line">
            {RESORT.facts.map((f) => <span key={f}>{f}</span>)}
          </p>
          <ul className="explorer" role="list" aria-label="Facilities">
            {RESORT.facilities.map((f, i) => (
              <li key={f.id} className={i === active ? 'is-active' : ''}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  aria-controls="explorer-detail"
                  onMouseEnter={() => show(i)}
                  onFocus={() => show(i)}
                  onClick={() => show(i)}
                >
                  {f.name}
                </button>
              </li>
            ))}
          </ul>
          <p className="explorer-detail" id="explorer-detail" aria-live="polite">{RESORT.facilities[active].text}</p>
        </div>

        <div className="resort-visual">
          <div className="resort-frame notch-tr" ref={frame}>
            {RESORT.facilities.map((f, i) => (
              <div className="resort-layer" key={f.id} style={{ zIndex: i === 0 ? 1 : 0 }}>
                <img src={src(f.img, 1280)} srcSet={srcSet(f.img)} sizes="(min-width: 900px) 50vw, 100vw" alt={f.alt} loading="lazy" decoding="async" width="1280" height="854" />
              </div>
            ))}
          </div>
          <figure className="resort-inset">
            <img src={src('resort-entrance', 640)} alt="The Baliwood Bingin entrance with its arched windows and the B sign" loading="lazy" decoding="async" width="640" height="427" />
          </figure>
        </div>
      </div>
    </section>
  );
}
