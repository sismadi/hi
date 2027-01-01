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
  terompet: p('M8 86L60 8Q92 20 94 48Z', 'url(#emas)') + g('M24 63L46 76M40 39L73 59', '#e02b35', 7) + `<ellipse cx="77" cy="28" rx="10" ry="26" fill="url(#coklat)" transform="rotate(-48 77 28)"/>` + g('M9 85L3 95', '#2196e8', 7) +
    g('M62 80l6 8M80 72l10 4M44 90l1 8', '#ff6fae', 4),
  helm: p('M12 70C12 14 88 14 88 70Z', 'url(#emas)') + p('M42 28Q50 22 58 28V68H42Z', 'url(#emas)') + p('M4 68H96Q96 82 86 82H14Q4 82 4 68Z', 'url(#emas)') + kilau(28, 46, 5, 13),
  roda: [0, 45, 90, 135].map((a) => `<rect x="41" y="3" width="18" height="94" rx="4" fill="url(#biru)" transform="rotate(${a} 50 50)"/>`).join('') + `<circle cx="50" cy="50" r="35" fill="url(#biru)"/><circle cx="50" cy="50" r="15" fill="url(#emas)"/>`,
  candi: p('M4 96H46V74H36V56H42V34H46V8L30 34H24V56H16V74H4ZM96 96H54V74H64V56H58V34H54V8L70 34H76V56H84V74H96Z', 'url(#roti)') + g('M6 82H44M56 82H94M18 64H40M60 64H82M26 44H42M58 44H74', '#7a4212', 2),
  stupa: p('M6 82H94V96H6ZM14 70H86V82H14Z', 'url(#roti)') + p('M22 70C22 26 78 26 78 70Z', 'url(#emas)') + p('M40 30H60V42H40Z', 'url(#roti)') + p('M44 30L50 3L56 30Z', 'url(#emas)') + kilau(35, 52, 4, 10),
  salib: p('M40 4H60V28H84V48H60V96H40V48H16V28H40Z', 'url(#emas)') + g('M46 10V90M22 38H78', '#fff3b8', 3, 0.7),
  lilin: p('M34 42H66V92H34Z', 'url(#putih)') + p('M34 42H66V50Q62 66 56 50Q50 60 46 50Q40 72 34 50Z', 'url(#putih)') + g('M50 42V32', '#33180a', 2.5) +
    p('M50 4C66 22 62 34 50 34C38 34 34 22 50 4Z', 'url(#emas)') + p('M50 17C57 25 55 31 50 31C45 31 43 25 50 17Z', 'url(#merah)') + `<ellipse cx="50" cy="93" rx="32" ry="7" fill="url(#emas)"/>`,
  angpau: p('M20 6H80Q86 6 86 12V90Q86 96 80 96H20Q14 96 14 90V12Q14 6 20 6Z', 'url(#merah)') + p('M14 14Q50 60 86 14V12Q86 6 80 6H20Q14 6 14 12Z', 'url(#merah)') + g('M15 16Q50 58 85 16', '#ffd36b', 2) +
    `<circle cx="50" cy="40" r="14" fill="url(#emas)"/>` + p('M45 35H55V45H45Z', 'url(#merah)') + g('M30 74H70M36 84H64', '#ffd36b', 3),
  bambu: `<g transform="rotate(28 50 50)">${p('M41 98V30L59 3V98Z', 'url(#hijau)')}${g('M41 54H59M41 78H59', '#d4f58a', 3)}${p('M59 30C76 26 90 32 94 44C82 46 66 42 59 34Z', 'url(#merah)')}${p('M59 38C72 40 82 48 84 60C72 60 62 50 59 42Z', 'url(#putih)')}</g>`,
  pensil: `<g transform="rotate(45 50 50)">${p('M37 8Q37 2 43 2H57Q63 2 63 8V18H37Z', 'url(#pink)')}${p('M37 18H63V26H37Z', 'url(#putih)')}${p('M37 26H63V74H37Z', 'url(#emas)')}${p('M37 74H63L50 98Z', 'url(#roti)')}${p('M45 89H55L50 98Z', '#222222')}${g('M46 28V72M54 28V72', '#8a5a05', 1.5, 0.5)}</g>`,
  kambing: p('M30 34C8 36 4 12 24 5C18 20 28 22 40 27ZM70 34C92 36 96 12 76 5C82 20 72 22 60 27Z', 'url(#coklat)') + p('M26 40L4 52Q14 64 30 54ZM74 40L96 52Q86 64 70 54Z', 'url(#roti)') +
    p('M28 30Q50 16 72 30L64 72Q58 88 50 88Q42 88 36 72Z', 'url(#putih)') + `<circle cx="40" cy="46" r="4.5" fill="#222222"/><circle cx="60" cy="46" r="4.5" fill="#222222"/>` + g('M44 71L47 74M56 71L53 74M44 80Q50 83 56 80', '#6b3a1f', 2.5) + p('M44 86L50 99L56 86Z', 'url(#putih)'),
  matahari: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => `<path d="M45 22L50 2L55 22Z" fill="url(#emas)" transform="rotate(${a} 50 50)"/>`).join('') + `<circle cx="50" cy="50" r="27" fill="url(#emas)"/>` + kilau(41, 40, 5, 10),
  pelangi: ['#e02b35', '#ff8c1a', '#ffd23f', '#55a630', '#2196e8', '#9b59d0'].map((c, i) => g(`M${8 + i * 6} 78A${42 - i * 6} ${42 - i * 6} 0 0 1 ${92 - i * 6} 78`, c, 6.2)).join('') +
    p('M2 90C-4 76 12 70 18 76C22 66 40 70 36 82C42 90 30 92 26 90ZM98 90C104 76 88 70 82 76C78 66 60 70 64 82C58 90 70 92 74 90Z', 'url(#putih)'),
  kupu: p('M50 48C36 10 2 6 5 30C8 48 26 56 50 54ZM50 48C64 10 98 6 95 30C92 48 74 56 50 54Z', 'url(#ungu)') + p('M50 54C22 52 10 72 22 86C34 96 48 78 50 60ZM50 54C78 52 90 72 78 86C66 96 52 78 50 60Z', 'url(#pink)') +
    `<ellipse cx="50" cy="55" rx="5" ry="27" fill="url(#coklat)"/>` + g('M49 30Q42 14 34 12M51 30Q58 14 66 12', '#6b3a1f', 2) + [[22, 28], [78, 28], [27, 74], [73, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#ffffff" opacity="0.85"/>`).join(''),
  piala: g('M28 16C4 14 6 46 36 48M72 16C96 14 94 46 64 48', 'url(#emas)', 6) + p('M25 6H75V30Q74 56 50 60Q26 56 25 30Z', 'url(#emas)') + p('M44 58H56L60 78H40Z', 'url(#emas)') + p('M28 78H72V94H28Z', 'url(#coklat)') + p('M50 16L54 26H64L56 32L59 42L50 36L41 42L44 32L36 26H46Z', 'url(#putih)') + kilau(34, 22, 3, 11),
  mahkota: p('M10 78L4 22L30 48L50 10L70 48L96 22L90 78Z', 'url(#emas)') + p('M10 76H90V92H10Z', 'url(#emas)') + [['merah', 4, 20], ['biru', 50, 9], ['merah', 96, 20], ['biru', 30, 84], ['merah', 50, 66], ['biru', 70, 84]].map(([c, x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="url(#${c})"/>`).join(''),
  surat: p('M6 24H94V84H6Z', 'url(#putih)') + p('M6 84L42 52H58L94 84Z', 'url(#putih)') + g('M7 83L42 52M93 83L58 52', '#a9b3d1', 2) + p('M6 24H94L50 62Z', 'url(#putih)') + g('M7 25L50 62L93 25', '#a9b3d1', 2) +
    p('M50 74C38 65 35 60 36 54C38 47 47 47 50 53C53 47 62 47 64 54C65 60 62 65 50 74Z', 'url(#merah)'),
  botol: p('M42 16Q40 2 50 2Q60 2 58 16Z', 'url(#roti)') + p('M34 16H66V28H34Z', 'url(#biru)') + p('M30 28H70Q76 36 76 44V88Q76 97 66 97H34Q24 97 24 88V44Q24 36 30 28Z', 'url(#putih)') + p('M24 56H76V88Q76 97 66 97H34Q24 97 24 88Z', 'url(#pink)') + g('M62 44H72M64 54H72M62 64H72M64 74H72', '#4a5a9a', 2),
  konfeti: p('M8 94L34 38L62 66Z', 'url(#emas)') + g('M46 36Q50 14 68 12M60 48Q76 30 94 40M66 60Q84 58 90 74', 'url(#pink)', 5) + [[30,14],[78,22],[90,56],[56,26]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="5" fill="url(#biru)"/>`).join(''),
  jam: `<circle cx="50" cy="52" r="44" fill="url(#emas)"/><circle cx="50" cy="52" r="34" fill="url(#putih)"/>` + g('M50 52V26M50 52H68', 'url(#emas)', 6),
  merpati: p('M8 52Q24 44 34 52Q34 18 62 8Q58 34 66 50Q74 30 94 36Q82 44 80 58Q72 82 44 80L14 92L26 70Q12 66 8 52Z', 'url(#putih)') + `<circle cx="24" cy="55" r="3" fill="url(#emas)"/>`,
  kurma: g('M50 6V34M50 20Q68 4 84 10', 'url(#hijau)', 5) + [[34,48],[54,44],[72,54],[42,72],[63,76]].map(([x,y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="16" fill="url(#coklat)"/>`).join(''),
  lonceng: p('M18 76Q28 66 28 42Q30 16 50 16Q70 16 72 42Q72 66 82 76Z', 'url(#emas)') + `<circle cx="50" cy="84" r="10" fill="url(#biru)"/>` + p('M50 16L28 4V26ZM50 16L72 4V26Z', 'url(#biru)'),
  kelinci: p('M36 48C20 30 20 2 32 4C44 8 46 28 46 44ZM64 48C80 30 80 2 68 4C56 8 54 28 54 44Z', 'url(#putih)') + `<circle cx="50" cy="66" r="29" fill="url(#putih)"/><circle cx="40" cy="60" r="4" fill="url(#emas)"/><circle cx="60" cy="60" r="4" fill="url(#emas)"/>` + p('M43 72H57L50 80Z', 'url(#pink)'),
  jeruk: `<circle cx="50" cy="58" r="38" fill="url(#emas)"/>` + p('M50 22Q58 2 86 10Q76 32 50 22Z', 'url(#hijau)') + g('M28 48Q32 36 44 32', 'url(#putih)', 5),
  padi: g('M50 98Q46 54 62 8', 'url(#emas)', 4) + [[60,16],[50,28],[68,30],[46,44],[64,46],[42,60],[61,62],[41,76],[60,78]].map(([x,y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="11" fill="url(#emas)" transform="rotate(${x<55?-35:35} ${x} ${y})"/>`).join(''),
  rantai: [[30,30],[50,50],[70,70]].map(([x,y],i) => `<rect x="${x-22}" y="${y-13}" width="44" height="26" rx="13" fill="none" stroke="url(#${i%2?'putih':'emas'})" stroke-width="8" transform="rotate(45 ${x} ${y})"/>`).join(''),
  apel: p('M50 32C70 16 94 30 90 56C86 82 68 98 50 88C32 98 14 82 10 56C6 30 30 16 50 32Z', 'url(#merah)') + g('M50 30Q48 16 56 6', 'url(#coklat)', 5) + p('M54 20Q68 4 82 12Q70 28 54 20Z', 'url(#hijau)'),
  palu: p('M44 34H56V96H44Z', 'url(#roti)') + p('M14 10H74L88 24V38H14Z', 'url(#emas)'),
};
