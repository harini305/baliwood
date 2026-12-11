'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { VILLA } from '@/lib/content';
import { src } from '@/lib/images';
import { useSite } from './SiteState';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// The villa: the drone video over the pool (the B tiled in its floor) sits in a step-notched
// inset frame that widens to full bleed as the section scrolls up to the header (scrubbed
// clip-path). Landing via the nav, it is already fully open.
export default function Villa() {
  const root = useRef(null);
  const video = useRef(null);
  const [tab, setTab] = useState(0);
  const { askAbout } = useSite();

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.villa-media',
        { clipPath: 'polygon(6% 9%, 88% 9%, 88% 14%, 94% 14%, 94% 91%, 6% 91%)' },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 100% 0%, 100% 100%, 0% 100%)',
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top top+=84', scrub: 0.4 },
        },
      );
    });
    return () => mm.revert();
  }, { scope: root });

  // Play only while on screen (saves battery); never autoplay under reduced motion.
  useEffect(() => {
    const v = video.current;
    if (!v) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    // the video file is only requested once the villa is about to scroll into view
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      const s = v.querySelector('source');
      if (!s.getAttribute('src')) { s.src = s.dataset.src; v.load(); }
    }, { rootMargin: '400px 0px' });
    near.observe(v);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.2 });
    io.observe(v);
    return () => { near.disconnect(); io.disconnect(); };
  }, []);

  const onKey = (e) => {
    const n = VILLA.tabs.length;
    let k = null;
    if (e.key === 'ArrowRight') k = (tab + 1) % n;
    if (e.key === 'ArrowLeft') k = (tab - 1 + n) % n;
    if (e.key === 'Home') k = 0;
    if (e.key === 'End') k = n - 1;
    if (k === null) return;
    e.preventDefault();
    setTab(k);
    document.getElementById(`villa-tab-${VILLA.tabs[k].id}`)?.focus();
  };

  return (
    <section id="villa" className="screen villa" ref={root}>
      <div className="villa-media">
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          poster={src('villa-poster', 1440)}
          aria-hidden="true"
        >
          <source data-src="/media/villa-drone.mp4" type="video/mp4" />
        </video>
        <div className="villa-scrim" aria-hidden="true" />
      </div>

      <div className="villa-inner wrap">
        <div className="villa-panel">
          <h2>{VILLA.title}</h2>
          <p className="villa-lead">{VILLA.lead}</p>
          <div className="villa-price">
            <span>{VILLA.price.from}</span>
            <strong>{VILLA.price.amount}</strong>
            <span>{VILLA.price.per}</span>
          </div>
          <p className="facts-line facts-light">
            {VILLA.facts.map((f) => <span key={f}>{f}</span>)}
          </p>

          <div className="tabs" role="tablist" aria-label="About the villa" onKeyDown={onKey}>
            {VILLA.tabs.map((t, i) => (
              <button
                key={t.id}
                id={`villa-tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={tab === i}
                aria-controls={`villa-panel-${t.id}`}
                tabIndex={tab === i ? 0 : -1}
                onClick={() => setTab(i)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="tab-panels">
            {VILLA.tabs.map((t, i) => (
              <p
                key={t.id}
                id={`villa-panel-${t.id}`}
                role="tabpanel"
                aria-labelledby={`villa-tab-${t.id}`}
                className={`tab-panel${tab === i ? ' is-on' : ''}`}
                aria-hidden={tab !== i}
                inert={tab !== i ? true : undefined}
              >
                {t.text}
              </p>
            ))}
          </div>
          <div className="btn-row">
            <button type="button" className="btn btn-sand" onClick={() => askAbout('Rent the villa')}>Request the villa</button>
          </div>
        </div>

        <ul className="villa-strip" aria-label="Inside the villa">
          {VILLA.strip.map((s) => (
            <li key={s.img} className="notch-tl">
              <img src={src(s.img, 640)} alt={s.alt} loading="lazy" decoding="async" width="640" height="427" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
