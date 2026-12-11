// Web copies are made by scripts/build-images.mjs as /images/<name>-<width>.webp
const SETS = [
  [/^hero-/, [960, 1440, 1920]],
  [/^villa-poster/, [1440]],
  [/^(resort-(shala|spa|pool|lounge)|well-|stay-)/, [800, 1280]],
  [/^room-/, [640, 960]],
  [/^bingin-/, [480, 720]],
  [/^gal-/, [360, 1280]],
  [/./, [640]],
];

export function widthsFor(name) {
  return SETS.find(([re]) => re.test(name))[1];
}

export function src(name, w) {
  const ws = widthsFor(name);
  return `/images/${name}-${w || ws[ws.length - 1]}.webp`;
}

export function srcSet(name) {
  return widthsFor(name).map((w) => `/images/${name}-${w}.webp ${w}w`).join(', ');
}
