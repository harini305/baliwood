'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ROOMS, ROOMS_INTRO } from '@/lib/content';
import { src, srcSet } from '@/lib/images';
import FlipCard from './FlipCard';
import Lightbox from './Lightbox';
import { useSite } from './SiteState';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Desktop with a mouse: the section pins under the header and scrolling moves the rooms
// sideways (ScrollTrigger scrub). Moving the cursor into the rail's left or right edge pans
// it toward that side, easing back as the cursor leaves the edge; the middle stays still. Touch, small screens and reduced motion keep the swipe rail.
const SCRUB_MQ = '(min-width: 900px) and (min-height: 600px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

function useScrollRail(sectionRef, railRef) {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(SCRUB_MQ, () => {
      const sec = sectionRef.current;
      const el = railRef.current;
      const cards = el.querySelectorAll('.room-card');
      const last = cards[cards.length - 1];
      el.classList.add('is-scrubbed');
      let T = 0; // px the rail travels
      let p = 0; // scroll progress 0..1
      let off = 0; // cursor pan in px
      const inset = () => el.parentElement.getBoundingClientRect().left;
      const visible = () => document.documentElement.clientWidth - 2 * inset();
      const measure = () => { T = Math.max(0, last.offsetLeft + last.offsetWidth - visible()); return T; };
      const setX = gsap.quickTo(el, 'x', { duration: 0.75, ease: 'power3.out' });
      const apply = () => setX(-gsap.utils.clamp(0, T, p * T + off));

      const st = ScrollTrigger.create({
        trigger: sec,
        start: () => `top ${document.querySelector('.site-header')?.offsetHeight || 84}px`,
        end: () => `+=${measure()}`,
        pin: true,
        refreshPriority: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => { p = self.progress; apply(); },
      });

      // Edge zones pan; the middle and any button hold still, so a Book or Photos button
      // never slides away from the pointer on its way there.
      const EDGE = 0.16;
      const onMove = (e) => {
        if (e.target.closest('button, a')) return;
        const r = sec.getBoundingClientRect();
        const t = gsap.utils.clamp(0, 1, (e.clientX - r.left) / r.width);
        const range = Math.min(T * 0.3, last.offsetWidth * 0.7);
        if (t < EDGE) off = -(1 - t / EDGE) * range;
        else if (t > 1 - EDGE) off = ((t - (1 - EDGE)) / EDGE) * range;
        else return;
        apply();
      };
      const onLeave = () => { off = 0; apply(); };
      // keyboard: bring a focused card into view by scrolling to its point on the track
      const onFocus = (e) => {
        const card = e.target.closest?.('.room-card');
        // keyboard only: a mouse press also focuses, and scrolling then would move the button away
        if (!card || !T || !e.target.matches(':focus-visible')) return;
        const want = gsap.utils.clamp(0, T, card.offsetLeft - (visible() - card.offsetWidth) / 2);
        off = 0;
        window.scrollTo({ top: st.start + (want / T) * (st.end - st.start), behavior: 'instant' });
      };
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      el.addEventListener('focusin', onFocus);
      return () => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
        el.removeEventListener('focusin', onFocus);
        el.classList.remove('is-scrubbed');
        gsap.set(el, { clearProps: 'x' });
      };
    });
    return () => mm.revert();
  }, []);
}

// Drag rail: native horizontal scroll with snap (touch, trackpad, keyboard) plus mouse drag.
// A drag never fires the click that follows it.
function useDragRail(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let down = false;
    let startX = 0;
    let startLeft = 0;
    let moved = 0;
    const onDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || el.classList.contains('is-scrubbed')) return;
      down = true; moved = 0; startX = e.clientX; startLeft = el.scrollLeft;
      el.classList.add('is-dragging');
    };
    const onMove = (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      el.classList.remove('is-dragging');
    };
    const onClick = (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } };
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('click', onClick, true);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('click', onClick, true);
    };
  }, [ref]);
}

export default function Rooms() {
  const rail = useRef(null);
  const section = useRef(null);
  const [gallery, setGallery] = useState(null);
  const { openBooking } = useSite();
  useDragRail(rail);
  useScrollRail(section, rail);

  return (
    <section id="rooms" className="screen rooms" ref={section}>
      <div className="rooms-inner wrap">
        <div className="split-head">
          <div>
            <h2>{ROOMS_INTRO.title}</h2>
            <p>{ROOMS_INTRO.text}</p>
          </div>
          <ul className="chips chips-quiet" aria-label="In every room">
              {ROOMS_INTRO.amenities.map((a) => <li key={a}>{a}</li>)}
            </ul>
        </div>

        <div className="room-rail" ref={rail} tabIndex={0} aria-label="Room types, scroll sideways">
          {ROOMS.map((r) => (
            <FlipCard
              key={r.id}
              className="room-card"
              label={`${r.name}: ${r.facts.join(', ')}`}
              front={(
                <>
                  <img src={src(r.cover, 960)} srcSet={srcSet(r.cover)} sizes="(min-width: 900px) 30vw, 80vw" alt={`${r.name} at Baliwood Bingin`} loading="lazy" decoding="async" draggable="false" width="960" height="640" />
                  <div className="room-front-text">
                    <h3>{r.name}</h3>
                    <p>{r.facts.join(' · ')}</p>
                  </div>
                </>
              )}
              back={(
                <>
                  <h3>{r.name}</h3>
                  <p className="room-facts">{r.facts.join(' · ')}</p>
                  <p className="room-text">{r.text}</p>
                  <ul className="chips">
                    {r.chips.map((c) => <li key={c}>{c}</li>)}
                  </ul>
                  <button type="button" className="room-peek" onClick={() => setGallery(r)} aria-label={`Open ${r.name} photos`}>
                    {r.gallery.slice(1, 3).map((g) => (
                      <img key={g} src={src(g, 360)} alt="" loading="lazy" decoding="async" draggable="false" width="360" height="240" />
                    ))}
                  </button>
                  <p className="room-terms">Flexible cancellation</p>
                  <div className="btn-row">
                    <button type="button" className="btn btn-pool" onClick={() => openBooking({ room: r.name })}>Book</button>
                    <button type="button" className="btn btn-outline" onClick={() => setGallery(r)}>Photos</button>
                  </div>
                </>
              )}
            />
          ))}
        </div>
      </div>
      <Lightbox room={gallery} onClose={() => setGallery(null)} />
    </section>
  );
}
