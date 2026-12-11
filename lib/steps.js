// Terrace-step edge: the site's signature shape (the resort's white courtyard steps and the
// two-tier glass-fronted pool spilling from tier to tier).
//
// p      0 → 1 progress (already eased by the caller)
// dir    where the edge travels: 'right' | 'left' | 'down' | 'up'
// steps  number of treads
// rise   how far each step lags the one before it, as a share of the travel (0.08–0.25)
// lead   'start' = the first band (top / left) leads, 'end' = the last band leads
//
// Works in a normalised space: u runs along the travel, v across it. Band i spans
// v = i/n … (i+1)/n and has reached u_i. The edge is a staircase of risers (u = u_i) and
// treads (v = band boundary). At p = 0 every u_i ≤ 0 (nothing shown), at p = 1 every u_i ≥ 1.
export function stepPolygon(p, { dir = 'right', steps = 3, rise = 0.15, lead = 'start' } = {}) {
  const n = Math.max(1, steps);
  const span = 1 + rise * (n - 1);
  const u = [];
  for (let i = 0; i < n; i += 1) {
    const order = lead === 'start' ? i : n - 1 - i;
    u.push(Math.min(1, Math.max(0, p * span - rise * order)));
  }
  const pts = [[0, 0]];
  for (let i = 0; i < n; i += 1) {
    pts.push([u[i], i / n], [u[i], (i + 1) / n]);
  }
  pts.push([0, 1]);

  const map = ([a, b]) => {
    switch (dir) {
      case 'left': return [1 - a, b];
      case 'down': return [b, a];
      case 'up': return [b, 1 - a];
      default: return [a, b];
    }
  };
  // Fully open: return a plain rectangle so nothing hairline-thin is left at the edges.
  if (p >= 1) return 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
  return `polygon(${pts.map(map).map(([x, y]) => `${(x * 100).toFixed(3)}% ${(y * 100).toFixed(3)}%`).join(', ')})`;
}

export const CLOSED = 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)';
