// Ilustrasi bergradasi (kesan 3D) dalam kotak 100x100.
const radial = (id, a, b, c) => `<radialGradient id="${id}" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="${a}"/><stop offset="0.5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
export const DEFS = radial('merah', '#ff9a8f', '#e02b35', '#7a0b1a') + radial('emas', '#fff3b8', '#f2b52e', '#8a5a05') +
  radial('biru', '#a9e4ff', '#2196e8', '#0a3f86') + radial('hijau', '#d4f58a', '#55a630', '#1d4d12') +
  radial('roti', '#ffd9a0', '#d98f3d', '#8a4b14') + radial('coklat', '#a86b45', '#6b3a1f', '#33180a');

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
};
