'use client';
import { useEffect, useRef, useState } from 'react';
import { src } from '@/lib/images';

// Room photo dialog: one large photo plus thumbnails (the others dim; no outlines).
// Keyboard: left/right keys; touch: swipe; Escape closes.
export default function Lightbox({ room, onClose }) {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const touch = useRef(0);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (room && !d.open) { setI(0); d.showModal(); document.documentElement.classList.add('dialog-open'); }
    if (!room && d.open) d.close();
  }, [room]);

  const n = room ? room.gallery.length : 0;
  const go = (k) => setI((v) => (v + k + n) % n);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={room ? `${room.name} photos` : 'Room photos'}
      onClose={() => { document.documentElement.classList.remove('dialog-open'); onClose(); }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
    >
      {room && (
        <>
          <div className="lb-head">
            <h2>{room.name}</h2>
            <button type="button" className="bd-close" onClick={() => ref.current?.close()}>Close</button>
          </div>
          <div
            className="lb-stage"
            onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); }}
          >
            <img key={room.gallery[i]} src={src(room.gallery[i], 1280)} alt={`${room.name}, photo ${i + 1} of ${n}`} decoding="async" />
            <button type="button" className="lb-nav lb-prev" onClick={() => go(-1)}>Previous</button>
            <button type="button" className="lb-nav lb-next" onClick={() => go(1)}>Next</button>
          </div>
          <div className="lb-thumbs">
            {room.gallery.map((g, k) => (
              <button key={g} type="button" className={k === i ? 'is-on' : ''} aria-label={`Show photo ${k + 1}`} aria-current={k === i ? 'true' : undefined} onClick={() => setI(k)}>
                <img src={src(g, 360)} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
          <ul className="lb-features" aria-label="Room features">
            {room.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </>
      )}
    </dialog>
  );
}
