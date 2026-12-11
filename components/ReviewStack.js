'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

// Review stack: the top card can be dragged or flicked aside (pointer), and it tucks in behind
// the others; the name pills jump straight to a guest. Cards are real quotes, first names only.
export default function ReviewStack({ reviews }) {
  const [order, setOrder] = useState(() => reviews.map((_, i) => i));
  const stack = useRef(null);
  const drag = useRef(null);
  const busy = useRef(false);

  const bringToFront = (idx) => {
    setOrder((o) => [idx, ...o.filter((k) => k !== idx)]);
  };

  // Send the top card to the back with a short throw in the direction it was pushed.
  const sendBack = (dir = 1) => {
    if (busy.current) return;
    const top = stack.current?.querySelector('.review.is-top');
    const finish = () => {
      setOrder((o) => [...o.slice(1), o[0]]);
      busy.current = false;
    };
    if (!top || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
    busy.current = true;
    gsap.to(top, {
      x: dir * 140,
      rotation: dir * 6,
      opacity: 0,
      duration: 0.28,
      ease: 'power2.out',
      onComplete: () => {
        gsap.set(top, { clearProps: 'transform,opacity' });
        finish();
      },
    });
  };

  useEffect(() => {
    const el = stack.current;
    if (!el) return undefined;
    const onDown = (e) => {
      const card = e.target.closest('.review.is-top');
      if (!card || e.button > 0) return;
      drag.current = { x: e.clientX, card, dx: 0 };
      card.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
      const d = drag.current;
      if (!d) return;
      d.dx = e.clientX - d.x;
      gsap.set(d.card, { x: d.dx, rotation: d.dx / 40 });
    };
    const onUp = () => {
      const d = drag.current;
      if (!d) return;
      drag.current = null;
      if (Math.abs(d.dx) > 70) sendBack(Math.sign(d.dx));
      else gsap.to(d.card, { x: 0, rotation: 0, duration: 0.25, ease: 'power2.out', clearProps: 'transform' });
    };
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
    };
  });

  return (
    <div className="reviews">
      <div className="review-stack" ref={stack} aria-live="polite">
        {order.map((idx, depth) => {
          const r = reviews[idx];
          return (
            <blockquote
              key={r.name}
              className={`review depth-${Math.min(depth, 3)}${depth === 0 ? ' is-top' : ''}`}
              aria-hidden={depth === 0 ? undefined : 'true'}
            >
              <p>{r.quote}</p>
              <footer>{r.name}</footer>
            </blockquote>
          );
        })}
      </div>
      <div className="review-controls">
        <div className="review-names" role="group" aria-label="Choose a guest review">
          {reviews.map((r, i) => (
            <button key={r.name} type="button" aria-pressed={order[0] === i} onClick={() => bringToFront(i)}>{r.name}</button>
          ))}
        </div>
        <button type="button" className="btn btn-outline btn-small" onClick={() => sendBack(1)}>Next review</button>
      </div>
    </div>
  );
}
