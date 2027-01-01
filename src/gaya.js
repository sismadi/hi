// Lima gaya, disalin dari latar-1..5.png. Koordinat memakai ukuran asli 1920x1080.
import { ILUS, DEFS } from './ilustrasi.js';
import { IKON } from './aksen.js';

const EMAS = '#d4a24a', HIJAU = '#3a9a6e', BIRU = '#229ae0';

// keliling dihitung sendiri: perender PNG (resvg) mengabaikan pathLength
// irisan: [mulai %, panjang %, warna], searah jarum jam dari pukul 12
const cincin = (x, y, r, tebal, irisan) => irisan.map(([m, p, w]) => {
  const c = 2 * Math.PI * r / 100;
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${w}" stroke-width="${tebal}" stroke-dasharray="${p * c} ${(100 - p) * c}" stroke-dashoffset="${-m * c}" transform="rotate(-90 ${x} ${y})"/>`;
}).join('');

// ilustrasi menempati posisi donat, tetapi digeser agar utuh dan tidak menimpa teks
const ganti = (nama) => (x, y, r, tebal) => {
  let u = r < 50 ? 150 : Math.min(2 * r + tebal, 520);
  if (x < 960) [x, y, u] = [140, 925, 170]; // sudut kiri bawah: kecil saja
  else if (r >= 50) [x, y] = [Math.min(x, 1620), Math.max(u / 2 + 50, Math.min(y, 977 - u / 2))];
  return `<g transform="translate(${x - u / 2} ${y - u / 2}) scale(${u / 100})">${ILUS[nama]}</g>`;
};
const KECIL = [[0, 54, EMAS], [54, 26, HIJAU], [80, 20, BIRU]];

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
  'latar-1': { ...gelap, latar: ['#0a1854', '#2e69b2'], gambar: (donat) =>
    donat(1650, 150, 341, 80, [[0, 54.5, '#2468c0']]) + donat(1190, 175, 28, 13, KECIL) },
  'latar-2': { ...gelap, latar: ['#08163f', '#184a9e'], gambar: (donat) =>
    donat(1660, 560, 280, 80, [[0, 49.5, '#1f62c0'], [80, 19.5, EMAS]]) },
  'latar-3': { tinta: '#011a6b', aksen: '#2e90fa', logo: '#023778', hati: '#ffffff', latar: ['#f3f6ff', '#d6e1ff'], gambar: (donat) =>
    donat(1680, 120, 340, 80, [[0, 54.5, '#8aa6e8'], [55, 44.5, '#aabdf0']]) + donat(1180, 170, 28, 13, KECIL) },
  'latar-4': { ...gelap, latar: ['#0a1c58', '#184494'], gambar: (donat) =>
    donat(1700, 980, 340, 80, [[0, 35, EMAS], [85, 14.5, BIRU]]) },
  'latar-5': { ...gelap, latar: ['#0a1854', '#2961ac'], gambar: (donat) =>
    donat(1700, 200, 147, 46, [[0, 44.5, EMAS], [45, 29.5, HIJAU], [75, 24.5, BIRU]]) +
    donat(100, 1000, 230, 60, [[0, 40, '#4b4fc0']]) },
};

// nama tema lama di ucapan.data.js tetap berlaku
export const ALIAS = { ungu: 'latar-1', biru: 'latar-2', terang: 'latar-3', hijau: 'latar-4', merah: 'latar-5' };

// aksen besar: sengaja terpotong tepi kartu dan tertimpa hiasan, opasitas 50%
const POSISI = [[1790, 880, 640], [820, 60, 440]]; // [x pusat, y pusat, ukuran]
function aksenBesar(k, t) {
  const warna = { A: t.aksen, B: BIRU, C: t.tinta };
  return (k.aksen ?? []).slice(0, 2).map((nama, i) => {
    const [x, y, u] = POSISI[i];
    const ikon = (IKON[nama] ?? '').replace(/"([ABC])"/g, (_, h) => `"${warna[h]}"`);
    return `<g opacity="0.5" transform="translate(${x - u / 2} ${y - u / 2}) scale(${u / 100})">${ikon}</g>`;
  }).join('');
}

export function latarSvg(k, t) {
  let hiasan = t.gambar(ILUS[t.ilus] ? ganti(t.ilus) : cincin);
  if (t.hiasan) hiasan = hiasan.replace(/"#fff"/g, `"${t.hiasan}"`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 19 1920 1008">
<defs><linearGradient id="g" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="${t.latar[0]}"/><stop offset="1" stop-color="${t.latar[1]}"/></linearGradient>
${DEFS}</defs><rect width="1920" height="1080" fill="url(#g)"/>${aksenBesar(k, t)}${hiasan}
<circle cx="126" cy="116" r="45" fill="${t.logo}"/>
<path d="M126 139C108 131 104 120 104 111C106 98 119 98 126 107C133 98 146 98 148 111C148 120 144 131 126 139Z" fill="${t.hati}"/>
</svg>`;
}
