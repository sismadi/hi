// Kartu 1200x630: teks di kiri, satu bingkai berisi ilustrasi setema di kanan.
import { ILUS } from './ilustrasi.js';
import { IKON } from './aksen.js';

// tiap palet tepat 3 warna: latar, tinta, aksen
const w = (bg, tinta, aksen) => ({ bg, tinta, aksen });
export const WARNA = {
  biru: w('#14213d', '#ffffff', '#fca311'),
  terang: w('#fdf6ec', '#1d3557', '#d62839'),
  hijau: w('#0b3d2e', '#f4f1de', '#f2b950'),
  ungu: w('#2b1650', '#fbeaff', '#ff8fc7'),
  merah: w('#7a1128', '#fff1e0', '#ffc145'),
};
// gaya lama pada tautan yang sudah tersebar
export const ALIAS = { 'latar-1': 'ungu', 'latar-2': 'biru', 'latar-3': 'terang', 'latar-4': 'hijau', 'latar-5': 'merah' };

const AKSEN = ['emas', 'pink', 'merah', 'coklat'];
const DETAIL = ['#ffd36b', '#e4f7a1', '#d4f58a', '#222', '#222222'];
const AKSEN_HEX = ['#f2b52e', '#ffd23f', '#ff6fae', '#e02b35', '#e3202a', '#e5323b', '#d7262f', '#ffb300', '#ff8c1a', '#8fce4a'];

// semua warna asli ilustrasi dipetakan ke 3 warna palet;
// garis tepi sewarna latar memisahkan bentuk yang bertumpuk
export function gambarIlus(nama, p) {
  const isi = ILUS[nama] ?? (IKON[nama] ?? '').replace(/"A"/g, `"url(#emas)"`).replace(/"[BC]"/g, `"url(#putih)"`);
  const warna = isi.replace(/url\(#(\w+)\)|#[0-9a-f]{3,6}\b/g, (m, id) =>
    id ? (AKSEN.includes(id) ? p.aksen : p.tinta) : DETAIL.includes(m) ? p.bg : AKSEN_HEX.includes(m) ? p.aksen : p.tinta);
  return `<g stroke="${p.bg}" stroke-width="1.5">${warna}</g>`;
}

const taruh = (isi, x, y, u) => `<g transform="translate(${x - u / 2} ${y - u / 2}) scale(${u / 100})">${isi}</g>`;
const POSISI = [[808, 188], [1032, 188], [795, 505], [1045, 505]];

const diagram = (p) => [[54, 0, p.aksen], [26, 54, p.tinta], [20, 80, p.aksen]].map(([n, m, c], i) => {
  const k = 2 * Math.PI * 39 / 100;
  return `<circle cx="50" cy="50" r="39" fill="none" stroke="${c}" stroke-opacity="${i === 2 ? 0.5 : 1}" stroke-width="18" stroke-dasharray="${n * k} ${(100 - n) * k}" stroke-dashoffset="${-m * k}" transform="rotate(-90 50 50)"/>`;
}).join('');

export function latarSvg(k, t) {
  const utama = t.ilus === 'diagram' ? diagram(t) : gambarIlus(t.ilus, t);
  // 4 pendamping dari set yang sama, tanpa mengulang ilustrasi utama
  const lain = k.set.filter((n) => n !== t.ilus).slice(0, 4);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${t.bg}"/>
<path d="M690 590V270a230 230 0 0 1 460 0V590Z" fill="none" stroke="${t.aksen}" stroke-width="6"/>
<path d="M704 576V270a216 216 0 0 1 432 0V576Z" fill="none" stroke="${t.tinta}" stroke-width="2"/>
${taruh(utama, 920, 345, 240)}${lain.map((n, i) => taruh(gambarIlus(n, t), ...POSISI[i], 105)).join('')}
<circle cx="74" cy="66" r="24" fill="${t.tinta}"/>
<path d="M74 78C65 74 62 68 62 63C63 56 71 56 74 61C77 56 85 56 86 63C86 68 83 74 74 78Z" fill="${t.bg}"/>
</svg>`;
}
