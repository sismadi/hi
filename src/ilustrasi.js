// Ilustrasi bergradasi (kesan 3D) dalam kotak 100x100.
const radial = (id, a, b, c) => `<radialGradient id="${id}" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="${a}"/><stop offset="0.5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
export const DEFS = radial('merah', '#ff9a8f', '#e02b35', '#7a0b1a') + radial('emas', '#fff3b8', '#f2b52e', '#8a5a05') +
  radial('biru', '#a9e4ff', '#2196e8', '#0a3f86') + radial('hijau', '#d4f58a', '#55a630', '#1d4d12') +
  radial('roti', '#ffd9a0', '#d98f3d', '#8a4b14') + radial('coklat', '#a86b45', '#6b3a1f', '#33180a') +
  radial('pink', '#ffd0e4', '#ff6fae', '#a3215f') + radial('ungu', '#e3c8ff', '#9b59d0', '#4a1f7a') + radial('putih', '#ffffff', '#e8ecf8', '#a9b3d1');

const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
const g = (d, s, w, o = 1) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-opacity="${o}"/>`;
const kilau = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#ffffff" opacity="0.55" transform="rotate(-30 ${x} ${y})"/>`;
const balon = (x, y, w) => g(`M${x} ${y + 24}C${x - 8} ${y + 40} ${x + 8} ${y + 46} ${x} 99`, '#c9c9d6', 1) +
  `<ellipse cx="${x}" cy="${y}" rx="19" ry="23" fill="url(#${w})"/>` + p(`M${x - 4} ${y + 27}L${x} ${y + 21}L${x + 4} ${y + 27}Z`, `url(#${w})`) + kilau(x - 7, y - 9, 4, 8);

export const ILUS = {
  donat: p('M50 6a44 44 0 1 0 0.1 0ZM50 36a14 14 0 1 1-0.1 0Z', 'url(#roti)', 'fill-rule="evenodd"') +
    p('M50 11C70 10 90 28 88 50C90 62 80 60 76 68C72 78 66 70 58 82C50 92 44 78 34 82C24 82 26 70 18 66C8 60 12 52 12 46C12 26 30 11 50 11ZM50 36a14 14 0 1 0 0.1 0Z', 'url(#coklat)', 'fill-rule="evenodd"') +
    [['#ffd23f', 30, 30], ['#ff6fae', 62, 22], ['#6fd3ff', 74, 44], ['#ffffff', 40, 72], ['#8be28b', 23, 52], ['#ff6fae', 66, 66]].map(([c, x, y], i) => g(`M${x} ${y}l${i % 2 ? 5 : 6} ${i % 2 ? -4 : 3}`, c, 3)).join('') + kilau(30, 24, 5, 11),
  balon: balon(30, 36, 'biru') + balon(70, 40, 'emas') + balon(50, 26, 'merah'),
  lampion: g('M50 0V14', '#f2b52e', 2) + `<ellipse cx="50" cy="48" rx="40" ry="32" fill="url(#merah)"/>` +
    g('M50 16C24 28 24 68 50 80C76 68 76 28 50 16V80M50 16C6 26 6 70 50 80C94 70 94 26 50 16', '#ffd36b', 1.5, 0.7) +
    p('M32 11H68V19H32ZM32 77H68V85H32Z', 'url(#emas)') + g('M44 85V98M50 85V100M56 85V98', '#f2b52e', 2.5) + kilau(30, 36, 5, 13),
  ketupat: g('M50 16C36 2 30 16 20 4M50 16C64 2 70 16 80 4', '#8fce4a', 5) + p('M50 14L90 53L50 92L10 53Z', 'url(#hijau)') +
    g('M20 43L60 82M30 33L70 72M40 24L80 63M80 43L40 82M70 33L30 72M60 24L20 63', '#e4f7a1', 4, 0.75) + g('M50 92L40 100M50 92L60 100', '#8fce4a', 4),
  sabit: p('M64 4C34 2 8 24 8 53C8 82 36 102 68 94C46 88 32 72 32 50C32 28 44 12 64 4Z', 'url(#emas)') +
    p('M70 28L76 42L91 43L79 53L83 68L70 60L57 68L61 53L49 43L64 42Z', 'url(#emas)') + kilau(22, 34, 3, 12),
  bendera: g('M14 8V98', '#d9d9e2', 5) + `<circle cx="14" cy="7" r="5" fill="url(#emas)"/>` +
    p('M17 12C38 0 56 26 92 14V40C58 52 40 26 17 38Z', 'url(#merah)') + p('M17 38C40 26 58 52 92 40V66C58 78 40 52 17 64Z', '#f4f4f8') +
    g('M40 10C46 30 38 44 46 56M68 22C74 40 66 54 72 68', '#000000', 5, 0.12),
  kado: p('M14 44H86V94H14Z', 'url(#biru)') + p('M8 30H92V46H8Z', 'url(#biru)') + p('M14 46H86V51H14Z', '#000000', 'opacity="0.25"') +
    p('M43 30H57V94H43Z', 'url(#emas)') + p('M50 30C30 30 16 8 34 7C44 7 50 20 50 30C50 20 56 7 66 7C84 8 70 30 50 30Z', 'url(#emas)'),
  hati: p('M50 92C16 68 4 50 6 32C9 8 38 4 50 26C62 4 91 8 94 32C96 50 84 68 50 92Z', 'url(#merah)') + kilau(27, 30, 6, 12),
  bunga: g('M50 60V98', '#55a630', 4) + p('M50 88C36 90 26 80 24 70C38 68 48 76 50 88ZM50 80C64 82 74 72 76 62C62 60 52 68 50 80Z', 'url(#hijau)') +
    [0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="50" cy="19" rx="13" ry="18" fill="url(#pink)" transform="rotate(${a} 50 37)"/>`).join('') + `<circle cx="50" cy="37" r="12" fill="url(#emas)"/>`,
  kue: p('M10 62H90V90Q90 96 84 96H16Q10 96 10 90Z', 'url(#pink)') + p('M22 40H78V62H22Z', 'url(#roti)') +
    p('M22 40H78V48Q71 58 64 48Q57 58 50 48Q43 58 36 48Q29 58 22 48Z', 'url(#putih)') + p('M10 62H90V70Q80 80 70 70Q60 80 50 70Q40 80 30 70Q20 80 10 70Z', 'url(#putih)') +
    p('M46 20H54V40H46Z', 'url(#biru)') + p('M50 3C59 11 57 19 50 19C43 19 41 11 50 3Z', 'url(#emas)'),
  bintang: p('M50 4L62 36L96 38L69 59L79 93L50 73L21 93L31 59L4 38L38 36Z', 'url(#emas)') + kilau(39, 45, 4, 10),
  kembangapi: [[34, 36, 30, '#ffd23f'], [72, 30, 22, '#ff6fae'], [64, 70, 26, '#6fd3ff']].map(([x, y, s, c]) =>
    [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<g transform="rotate(${a} ${x} ${y})">${g(`M${x} ${y - s * 0.35}V${y - s * 0.85}`, c, 2.5)}<circle cx="${x}" cy="${y - s}" r="2" fill="${c}"/></g>`).join('') + `<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`).join(''),
  cincin: g('M36 34a27 27 0 1 0 0.1 0', 'url(#emas)', 9) + g('M64 34a27 27 0 1 0 0.1 0', 'url(#emas)', 9) + p('M52 18L58 9H70L76 18L64 34Z', 'url(#biru)') + kilau(61, 15, 2, 5),
  toga: p('M24 48V76C38 92 62 92 76 76V48L50 62Z', 'url(#biru)') + p('M50 14L98 38L50 62L2 38Z', 'url(#biru)') + g('M50 38L86 46V76', '#f2b52e', 3) + p('M80 74H92L95 92H77Z', 'url(#emas)'),
  buku: p('M4 26C18 18 36 18 50 28C64 18 82 18 96 26V90C82 82 64 84 50 94C36 84 18 82 4 90Z', 'url(#biru)') +
    p('M10 20C22 13 38 14 50 24C62 14 78 13 90 20V82C78 76 62 78 50 88C38 78 22 76 10 82Z', 'url(#putih)') + g('M50 24V88', '#a9b3d1', 2) +
    g('M18 34Q30 30 42 37M18 48Q30 44 42 51M18 62Q30 58 42 65M58 37Q70 30 82 34M58 51Q70 44 82 48M58 65Q70 58 82 62', '#6f7fae', 2.5),
  cemara: p('M43 80H57V96H43Z', 'url(#coklat)') + p('M50 44L90 84H10Z', 'url(#hijau)') + p('M50 28L82 64H18Z', 'url(#hijau)') + p('M50 12L74 44H26Z', 'url(#hijau)') +
    p('M50 1L54 10L63 11L56 17L58 26L50 21L42 26L44 17L37 11L46 10Z', 'url(#emas)') +
    [['merah', 40, 40], ['emas', 60, 56], ['biru', 36, 60], ['merah', 66, 76], ['emas', 30, 78], ['biru', 52, 74]].map(([c, x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="url(#${c})"/>`).join(''),
  telur: [['pink', 27, 60, -18], ['biru', 73, 60, 18], ['emas', 50, 50, 0]].map(([c, x, y, a]) =>
    `<g transform="rotate(${a} ${x} ${y})"><path d="M${x} ${y - 32}C${x + 14} ${y - 32} ${x + 22} ${y - 6} ${x + 22} ${y + 8}C${x + 22} ${y + 24} ${x + 12} ${y + 32} ${x} ${y + 32}C${x - 12} ${y + 32} ${x - 22} ${y + 24} ${x - 22} ${y + 8}C${x - 22} ${y - 6} ${x - 14} ${y - 32} ${x} ${y - 32}Z" fill="url(#${c})"/>${g(`M${x - 20} ${y + 6}l8 -7l8 7l8 -7l8 7l8 -7`, '#ffffff', 3)}</g>`).join(''),
  masjid: p('M8 38H18V94H8ZM82 38H92V94H82Z', 'url(#putih)') + p('M6 38L13 20L20 38ZM80 38L87 20L94 38Z', 'url(#emas)') +
    p('M22 58C22 34 44 36 50 18C56 36 78 34 78 58Z', 'url(#hijau)') + p('M20 56H80V94H20Z', 'url(#putih)') + p('M40 94V78Q40 68 50 62Q60 68 60 78V94Z', 'url(#emas)') +
    g('M50 18V8', '#f2b52e', 2.5) + `<circle cx="50" cy="7" r="4" fill="url(#emas)"/>` + p('M4 94H96V99H4Z', 'url(#emas)'),
  lentera: g('M50 0V10', '#f2b52e', 2.5) + p('M34 22Q50 2 66 22Z', 'url(#emas)') + p('M32 22H68L80 50L68 80H32L20 50Z', 'url(#emas)') +
    p('M38 28H62L71 50L62 74H38L29 50Z', 'url(#merah)') + g('M50 28V74M29 50H71', '#ffd36b', 2) + p('M30 80H70V87H30Z', 'url(#emas)') + g('M50 87V98', '#f2b52e', 3) + kilau(40, 40, 3, 7),
  bedug: g('M24 70L14 96M76 70L86 96M20 88H80', '#8a4b14', 6) + p('M22 24H78Q92 48 78 74H22Q8 48 22 24Z', 'url(#coklat)') +
    `<ellipse cx="24" cy="49" rx="13" ry="25" fill="url(#roti)"/>` + g('M40 25Q46 49 40 73M68 25Q76 49 68 73', '#f2b52e', 3),
  teratai: `<ellipse cx="50" cy="84" rx="46" ry="11" fill="url(#hijau)"/>` + p('M4 48C30 44 48 60 50 82C26 84 8 70 4 48ZM96 48C70 44 52 60 50 82C74 84 92 70 96 48Z', 'url(#ungu)') +
    p('M18 28C40 36 52 58 50 82C30 74 18 54 18 28ZM82 28C60 36 48 58 50 82C70 74 82 54 82 28Z', 'url(#pink)') + p('M50 12C68 34 68 62 50 82C32 62 32 34 50 12Z', 'url(#pink)') + kilau(44, 38, 3, 9),
  awan: p('M22 80C0 80 2 48 27 50C27 22 69 16 74 46C101 42 102 80 78 80Z', 'url(#putih)') + p('M72 6L76 16L87 17L79 24L81 35L72 29L63 35L65 24L57 17L68 16Z', 'url(#emas)'),
};
