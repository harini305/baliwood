'use client';
import { useState } from 'react';

// Image card that turns around in 3D: hover on fine pointers, tap on touch, focus on keyboard.
// Both faces share one box, so nothing jumps. Reduced motion swaps faces with a fade (CSS).
export default function FlipCard({ className = '', label, front, back }) {
  const [flipped, setFlipped] = useState(false);
  const onClick = (e) => {
    if (e.target.closest('a, button')) return; // the back's own controls keep working
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    setFlipped((f) => !f);
  };
  return (
    <article
      className={`flip ${className}${flipped ? ' is-flipped' : ''}`}
      tabIndex={0}
      aria-label={label}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Escape') { setFlipped(false); e.currentTarget.blur(); }
        if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) { e.preventDefault(); setFlipped((f) => !f); }
      }}
    >
      <div className="flip-inner">
        <div className="flip-face flip-front">{front}</div>
        <div className="flip-face flip-back">{back}</div>
      </div>
    </article>
  );
}
