// Lima gaya, disalin dari latar-1..5.png. Koordinat memakai ukuran asli 1920x1080.
import { ILUS, DEFS, P } from './ilustrasi.js';
import { IKON } from './aksen.js';

const warnaiIkon = (s) => s.replace(/"([ABC])"/g, (_, h) => `"${P[h]}"`);
// semua ilustrasi; versi bergradasi menang atas ikon datar bernama sama
export const SEMUA = { ...Object.fromEntries(Object.entries(IKON).map(([n, s]) => [n, warnaiIkon(s)])), ...ILUS };

// keliling dihitung sendiri: perender PNG (resvg) mengabaikan pathLength
// irisan: [mulai %, panjang %, warna], searah jarum jam dari pukul 12
const cincin = (x, y, r, tebal, irisan) => irisan.map(([m, p, w]) => {
  const c = 2 * Math.PI * r / 100;
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${w}" stroke-width="${tebal}" stroke-dasharray="${p * c} ${(100 - p) * c}" stroke-dashoffset="${-m * c}" transform="rotate(-90 ${x} ${y})"/>`;
}).join('');

// Tiap kartu memuat paling banyak dua model: satu besar (terpotong tepi, opasitas 50%) dan satu kecil (utuh).
// Posisi: [x pusat, y pusat, ukuran]
const BAWAH = [140, 925, 150], ATAS = [1180, 170, 150];
const cincinDonat = ([x, y, u], irisan) => cincin(x, y, u * 0.39, u * 0.18, irisan);
const model = (nama, [x, y, u]) => `<g transform="translate(${x - u / 2} ${y - u / 2}) scale(${u / 100})">${SEMUA[nama] ?? ''}</g>`;

function hiasanKartu(k, t) {
  const [besar, kecil] = t.posisi;
  if (t.ilus === 'diagram') {
    return `<g opacity="0.5">${cincinDonat(besar, KECIL)}</g>${cincinDonat(kecil, KECIL)}`;
  }
  const nama = SEMUA[t.ilus] ? t.ilus : k.ilustrasi;
  // pendamping: ilustrasi berikutnya dalam set acara yang sama
  const pendamping = k.aksen[(k.aksen.indexOf(nama) + 1) % k.aksen.length];
  return `<g opacity="0.5">${model(nama, besar)}</g>${model(pendamping, kecil)}`;
}
const KECIL = [[0, 54, P.A], [54, 26, P.B], [80, 20, P.C]];

// opsi warna: menimpa warna bawaan gaya
const w = (a, b, aksen) => ({ latar: [a, b], tinta: '#ffffff', aksen, logo: '#ffffff', hati: a, hiasan: '#fff' });
export const WARNA = {
  biru: w('#081a52', '#2b66b0', '#f5b942'),
  terang: { latar: ['#f4f7ff', '#d8e2ff'], tinta: '#011a6b', aksen: '#1f6fd6', logo: '#023778', hati: '#ffffff', hiasan: '#6f8fe8' },
  hijau: w('#043b2c', '#128a63', '#ffd166'),
  ungu: w('#25104f', '#6a3cb0', '#ffc2e2'),
  merah: w('#4a0a1c', '#b3263f', '#ffd9a0'),
};

const gelap = { tinta: '#ffffff', aksen: '#f5b942', logo: '#ffffff', hati: '#0b1d5c' };

export const TEMA = {
  'latar-1': { ...gelap, latar: ['#0a1854', '#2e69b2'], posisi: [[1700, 280, 820], BAWAH] },
  'latar-2': { ...gelap, latar: ['#08163f', '#184a9e'], posisi: [[1720, 560, 860], ATAS] },
  'latar-3': { tinta: '#011a6b', aksen: '#2e90fa', logo: '#023778', hati: '#ffffff', latar: ['#f3f6ff', '#d6e1ff'], posisi: [[1700, 200, 800], BAWAH] },
  'latar-4': { ...gelap, latar: ['#0a1c58', '#184494'], posisi: [[1700, 900, 820], ATAS] },
  'latar-5': { ...gelap, latar: ['#0a1854', '#2961ac'], posisi: [[1690, 720, 840], BAWAH] },
};

// nama tema lama di ucapan.data.js tetap berlaku
export const ALIAS = { ungu: 'latar-1', biru: 'latar-2', terang: 'latar-3', hijau: 'latar-4', merah: 'latar-5' };

export function latarSvg(k, t) {
  const hiasan = hiasanKartu(k, t);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 19 1920 1008">
<defs><linearGradient id="g" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="${t.latar[0]}"/><stop offset="1" stop-color="${t.latar[1]}"/></linearGradient>
${DEFS}</defs><rect width="1920" height="1080" fill="url(#g)"/>${hiasan}
<circle cx="126" cy="116" r="45" fill="${t.logo}"/>
<path d="M126 139C108 131 104 120 104 111C106 98 119 98 126 107C133 98 146 98 148 111C148 120 144 131 126 139Z" fill="${t.hati}"/>
</svg>`;
}
