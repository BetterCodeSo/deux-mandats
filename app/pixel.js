// Police bitmap 5 x 7 et petits dessins en pixels. Tout chiffre vedette de la page passe par ici.

const G = {
  '0': '01110100011001110101110011000101110', '1': '00100011000010000100001000010001110',
  '2': '01110100010000100010001000100011111', '3': '11110000010000101110000010000111110',
  '4': '00010001100101010010111110001000010', '5': '11111100001111000001000011000101110',
  '6': '00110010001000011110100011000101110', '7': '11111000010001000100010000100001000',
  '8': '01110100011000101110100011000101110', '9': '01110100011000101111000010001001100',
  A: '01110100011000111111100011000110001', B: '11110100011000111110100011000111110',
  C: '01110100011000010000100001000101110', D: '11100100101000110001100011001011100',
  E: '11111100001000011110100001000011111', F: '11111100001000011110100001000010000',
  G: '01110100011000010111100011000101111', H: '10001100011000111111100011000110001',
  I: '01110001000010000100001000010001110', J: '00111000100001000010000101001001100',
  K: '10001100101010011000101001001010001', L: '10000100001000010000100001000011111',
  M: '10001110111010110101100011000110001', N: '10001100011100110101100111000110001',
  O: '01110100011000110001100011000101110', P: '11110100011000111110100001000010000',
  Q: '01110100011000110001101011001001101', R: '11110100011000111110101001001010001',
  S: '01111100001000001110000010000111110', T: '11111001000010000100001000010000100',
  U: '10001100011000110001100011000101110', V: '10001100011000110001100010101000100',
  W: '10001100011000110101101011010101010', X: '10001100010101000100010101000110001',
  Y: '10001100011000101010001000010000100', Z: '11111000010001000100010001000011111',
  '%': '11000110010001000100010001001100011', ',': '00000000000000000000001100010001000',
  '.': '00000000000000000000000000110001100', '-': '00000000000000011111000000000000000',
  '+': '00000001000010011111001000010000000', ':': '00000011000110000000011000110000000',
  '/': '00001000100001000100010000100010000', ' ': '00000000000000000000000000000000000',
};
const plain = (s) => String(s).toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace('−', '-');

export function textWidth(s) { return plain(s).length * 6 - 1; }

// dessine un texte en pixels dans un contexte 2D, à l'échelle 1 (un pixel logique par point de la police)
export function drawText(ctx, s, x, y, color) {
  ctx.fillStyle = color;
  const str = plain(s);
  for (let i = 0; i < str.length; i++) {
    const g = G[str[i]] || G[' '];
    for (let k = 0; k < 35; k++) if (g[k] === '1') ctx.fillRect(x + i * 6 + (k % 5), y + Math.floor(k / 5), 1, 1);
  }
}

// crée ou met à jour un canvas qui affiche un texte en pixels ; la taille à l'écran se règle en CSS (hauteur)
export function pixelLabel(canvas, s, color = '#16233A') {
  const w = Math.max(1, textWidth(s));
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== 7) canvas.height = 7;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, 7);
  drawText(ctx, s, 0, 0, color);
  canvas.style.aspectRatio = `${w} / 7`;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', String(s));
  return canvas;
}

// pictogrammes 7 x 7 du journal, par catégorie d'événement
const ICONS = {
  pol: '0111110' + '1000001' + '1011101' + '1011101' + '1011101' + '1000001' + '0111110', // urne
  mes: '1111111' + '1000001' + '1011101' + '1000001' + '1011101' + '1000001' + '1111111', // texte de loi
  soc: '0010000' + '0010000' + '1111111' + '0010000' + '0010000' + '0101000' + '1000100', // manifestant
  fin: '1000000' + '1000001' + '1000010' + '1010100' + '1101000' + '1000000' + '1111111', // courbe
  eco: '0011100' + '0100010' + '1001001' + '1011101' + '1001001' + '0100010' + '0011100', // pièce
  eur: '0001000' + '0100010' + '0000000' + '1000001' + '0000000' + '0100010' + '0001000', // cercle d'étoiles
  monde: '0011100' + '0101010' + '1001001' + '1111111' + '1001001' + '0101010' + '0011100', // globe
  climat: '0001000' + '0100010' + '0011100' + '1011101' + '0011100' + '0100010' + '0001000', // soleil
};
export function iconCanvas(cat, color = '#16233A') {
  const c = document.createElement('canvas');
  c.width = 7; c.height = 7; c.className = 'px ico';
  const ctx = c.getContext('2d');
  ctx.fillStyle = color;
  const g = ICONS[cat] || ICONS.pol;
  for (let k = 0; k < 49; k++) if (g[k] === '1') ctx.fillRect(k % 7, Math.floor(k / 7), 1, 1);
  c.setAttribute('aria-hidden', 'true');
  return c;
}

// emblème d'un candidat : un bulletin de vote en pixels, à ses initiales. Aucun portrait.
export function emblem(canvas, initials, color) {
  const W = 28, H = 34;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#F1ECE2'; ctx.fillRect(2, 1, W - 4, H - 2);
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(W - 6, 1, 4, 1); ctx.fillRect(W - 4, 2, 2, 1); ctx.fillRect(W - 3, 3, 1, 1); // coin plié
  ctx.fillStyle = color; ctx.fillRect(2, H - 8, W - 4, 7);
  ctx.fillStyle = '#D3CCBD'; for (let y = 16; y < H - 10; y += 3) ctx.fillRect(6, y, W - 12, 1);
  const tw = textWidth(initials);
  drawText(ctx, initials, Math.round((W - tw) / 2), 5, '#16233A');
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', `Bulletin ${initials}`);
  return canvas;
}

export function hexToRgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
export function mix(a, b, t) { const A = hexToRgb(a), B = hexToRgb(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`; }
// rampe continue entre des couleurs d'ancrage, t de 0 à 1
export function ramp(stops, t) {
  t = Math.max(0, Math.min(1, t));
  const x = t * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(x));
  return mix(stops[i], stops[i + 1], x - i);
}
export const SEQ = ['#F1F5FB', '#DCE8F7', '#B4D0F2', '#7FB0EA', '#3F82D3', '#1F5AA8', '#143A73']; // une teinte, clair à foncé sur fond clair
export const DIV = ['#1F5AA8', '#4B8FE0', '#A9CBF2', '#E6E2DA', '#F2C594', '#D97A25', '#9A4E12']; // bleu, gris neutre, orange
