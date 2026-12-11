// Timber louvre turn for the hero (docs/site-build-plan.md, hero transition, round 2).
// The frame is cut into N slats like the resort's pergola louvres. Each slat carries the
// outgoing photo on its front and the incoming photo on its back, and turns 180° on its own
// axis with a stagger. The incoming photo is already the base underneath, so a slat that is
// edge-on shows the next view through the gap, exactly like a shutter opening.
// Only transform (slats) and opacity (shade) animate. The slats are removed after the turn.

function face(cls, img, w, h, ox, oy) {
  const f = document.createElement('div');
  f.className = `louvre-face ${cls}`;
  const i = document.createElement('img');
  i.alt = '';
  i.decoding = 'sync';
  i.src = img.currentSrc || img.src;
  i.style.cssText = `width:${w}px;height:${h}px;left:${-ox}px;top:${-oy}px;object-position:${img.style.objectPosition || '50% 50%'}`;
  const shade = document.createElement('div');
  shade.className = 'louvre-shade';
  f.append(i, shade);
  return { f, i, shade };
}

export function buildLouvres(host, outImg, inImg, { axis = 'y', count = 8, order = 'start' } = {}) {
  const W = host.offsetWidth;
  const H = host.offsetHeight;
  const len = axis === 'y' ? W : H;
  // fewer, wider slats on narrow screens so each one still reads as a louvre
  const n = axis === 'y' ? Math.max(4, Math.min(count, Math.round(count * W / 1440))) : count;
  const wrap = document.createElement('div');
  wrap.className = 'louvres';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.style.visibility = 'hidden';

  const slats = [];
  const imgs = [];
  for (let k = 0; k < n; k++) {
    const a = Math.round((k * len) / n);
    const b = Math.round(((k + 1) * len) / n);
    const el = document.createElement('div');
    el.className = `louvre${axis === 'x' ? ' is-x' : ''}`;
    // +1px overlap so no hairline seam shows between resting slats
    el.style.cssText = axis === 'y'
      ? `left:${a}px;top:0;width:${b - a + 1}px;height:${H}px`
      : `left:0;top:${a}px;width:${W}px;height:${b - a + 1}px`;
    const ox = axis === 'y' ? a : 0;
    const oy = axis === 'y' ? 0 : a;
    const front = face('louvre-front', outImg, W, H, ox, oy);
    const back = face('louvre-back', inImg, W, H, ox, oy);
    el.append(front.f, back.f);
    wrap.append(el);
    imgs.push(front.i, back.i);
    const mid = (n - 1) / 2;
    const rank = order === 'end' ? n - 1 - k : order === 'centre' ? Math.abs(k - mid) : k;
    slats.push({ el, shades: [front.shade, back.shade], rank });
  }
  host.append(wrap);
  const maxRank = Math.max(...slats.map((s) => s.rank)) || 1;
  slats.forEach((s) => { s.rank /= maxRank; });
  const ready = Promise.all(imgs.map((i) => i.decode().catch(() => {})));
  return { wrap, slats, ready, axis };
}
