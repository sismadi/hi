import { gambarIlus } from './gaya.js';
// Halaman generator: pratinjau memakai /latar.svg + teks HTML, tanpa merender PNG.
const SKRIP = String.raw`
const $ = (id) => document.getElementById(id);
const kapital = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const keSlug = (t) => encodeURIComponent(t.replace(/-/g, '--').replace(/\s+/g, '-'));

const nilai = (n) => document.querySelector('input[name="' + n + '"]:checked')?.value ?? '';

function isiDaftar() {
  const d = DATA[nilai('k')].daftar;
  $('s').replaceChildren(...Object.entries(d).map(([id, t], n) => {
    const label = document.createElement('label'), input = document.createElement('input'), span = document.createElement('span');
    Object.assign(input, { type: 'radio', name: 's', value: id, checked: n === 0 });
    span.textContent = t;
    label.append(input, span);
    return label;
  }));
  $('t').value = Object.values(d)[0];
  const k = DATA[nilai('k')];
  $('i').innerHTML = [['', 'Bawaan', k.ilustrasi], ...k.set.map((n) => [n, n, n]), ['diagram', 'Diagram donat', 'donat']]
    .map(([v, t, n], x) => '<label><input type="radio" name="i" value="' + v + '"' + (x ? '' : ' checked') + '><span><svg viewBox="0 0 100 100" aria-hidden="true">' + IKONS[n] + '</svg>' + t + '</span></label>').join('');
}

function laci(buka) {
  document.body.classList.toggle('buka', buka);
  $('laci').inert = !buka;
  $('tombol').setAttribute('aria-expanded', buka);
}

function perbarui() {
  const kat = nilai('k'), k = DATA[kat];
  const warna = nilai('c'), ilus = nilai('i');
  const t = WARNA[warna || k.tema];
  const asli = $('t').value.replace(/\s+/g, ' ').trim();
  const id = Object.keys(k.daftar).find((i) => k.daftar[i] === asli);
  const teks = id ? asli : kapital(asli) || Object.values(k.daftar)[0];
  for (const r of document.getElementsByName('s')) r.checked = r.value === id;
  const slug = id || (asli ? keSlug(teks) : Object.keys(k.daftar)[0]);
  const rute = [kat, '-', warna || '-', ilus || '-'].join('/');
  const path = rute + '/' + slug;
  const url = location.origin + '/?' + path;

  const latar = '/latar.svg?' + rute + '/-';
  if ($('latar').getAttribute('src') !== latar) $('latar').src = latar;
  $('kartu').style.color = t.tinta;
  $('sub').style.color = $('judul').style.color = t.aksen;
  $('judul').textContent = k.judul;
  $('judul').style.fontSize = (k.judul.length > 18 ? 48 : 64) / 12 + 'cqw';
  $('teks').textContent = teks;
  $('teks').style.fontSize = (teks.length > 70 ? 34 : 42) / 12 + 'cqw';
  $('url').value = url;
  $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(url);
  $('buka').href = url;
  $('png').href = '/og.png?' + path;
  $('salin').textContent = 'Salin tautan';
}

document.addEventListener('change', (e) => {
  const n = e.target.name;
  if (!n) return;
  if (n === 'k') isiDaftar();
  if (n === 's') $('t').value = DATA[nilai('k')].daftar[e.target.value];
  perbarui();
});
$('t').addEventListener('input', perbarui);
$('salin').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('url').value); $('salin').textContent = 'Tautan disalin'; }
  catch { $('url').select(); }
});
$('tombol').addEventListener('click', () => { laci(true); $('tutup').focus(); });
$('tutup').addEventListener('click', () => { laci(false); $('tombol').focus(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { laci(false); $('tombol').focus(); } });
isiDaftar();
perbarui();
laci(matchMedia('(min-width:900px)').matches);
`;

export function generator({ DATA, WARNA, MEREK, esc, MAKS, bebas }) {
  const json = (v) => JSON.stringify(v).replace(/</g, '\\u003c');
  const ui = WARNA.biru;
  const IKONS = Object.fromEntries([...new Set(Object.values(DATA).flatMap((v) => v.set).concat('donat'))].map((n) => [n, gambarIlus(n, ui)]));
  const kartu = (name, v, teks, gbr = '', pilih = false) => `<label><input type="radio" name="${name}" value="${esc(v)}"${pilih ? ' checked' : ''}><span>${gbr}${esc(teks)}</span></label>`;
  const grup = (judul, isi, kelas = '', id = '') => `<fieldset><legend>${judul}</legend><div class="opsi ${kelas}"${id ? ` id="${id}"` : ''}>${isi}</div></fieldset>`;
  const palet = (x) => `<i>${[x.bg, x.tinta, x.aksen].map((c) => `<b style="background:${c}"></b>`).join('')}</i>`;
  return `<!doctype html><html lang="id"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kirim ucapan</title>
<meta property="og:title" content="Kirim ucapan">
<meta property="og:image" content="https://hi.donat.id/og.png?ulang-tahun">
<link href="https://fonts.googleapis.com/css2?family=Pacifico&display=swap" rel="stylesheet">
<style>
:root{--bg:${ui.bg};--tinta:${ui.tinta};--aksen:${ui.aksen}}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;padding:20px;background:var(--bg);color:var(--tinta);font:16px/1.5 system-ui,sans-serif;transition:padding .25s}
main{max-width:900px;margin:auto;display:grid;gap:16px}
header{display:flex;justify-content:space-between;align-items:center;gap:12px}
h1{font:400 2rem Pacifico,cursive;margin:0}
h2{font-size:1rem;margin:0}
aside{position:fixed;top:0;right:0;bottom:0;width:min(340px,88vw);overflow-y:auto;padding:16px;background:var(--bg);border-left:2px solid var(--aksen);transform:translateX(100%);visibility:hidden;transition:transform .25s,visibility .25s;z-index:2}
.buka aside{transform:none;visibility:visible}
@media(min-width:900px){body.buka{padding-right:360px}.buka #tombol{visibility:hidden}}
@media(prefers-reduced-motion:reduce){body,aside{transition:none}}
label{display:block}
textarea,input:not([type=radio]){display:block;width:100%;font:inherit;padding:10px;border-radius:8px;border:1px solid var(--tinta)}
fieldset{border:0;margin:14px 0;padding:0;min-width:0}
legend{margin-bottom:6px;padding:0}
.opsi{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:3px}
.gulir{max-height:232px;overflow-y:auto}
.teks{grid-template-columns:1fr}
.opsi label{position:relative;cursor:pointer}
.opsi input{position:absolute;opacity:0}
.opsi span{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;height:100%;padding:8px 6px;border:2px solid transparent;border-radius:10px;box-shadow:inset 0 0 0 1px #ffffff40;font-size:13px;line-height:1.25;text-align:center}
.teks span{align-items:start;text-align:left}
.opsi input:checked+span{border-color:var(--aksen)}
.opsi input:focus-visible+span{outline:2px solid var(--tinta)}
.opsi svg{width:48px;height:48px}
.opsi i{display:flex;width:100%;height:28px;border-radius:6px;overflow:hidden;outline:1px solid #ffffff60}
.opsi b{flex:1}
#kartu{position:relative;aspect-ratio:1200/630;container-type:inline-size;overflow:hidden;border-radius:12px;outline:1px solid #ffffff30}
#kartu>*{position:absolute}
#latar{inset:0;width:100%;height:100%}
#merek{left:9cqw;top:3.67cqw;font-size:2cqw;line-height:1.25}
#sub{display:block;font-size:1cqw}
#isi{left:4.67cqw;width:49.17cqw;top:10cqw;height:35cqw;display:flex;flex-direction:column;justify-content:center;overflow-wrap:anywhere}
#judul{font-family:Pacifico,cursive;line-height:1.5}
#teks{line-height:1.35;margin-top:1.67cqw}
#kaki{left:4.67cqw;bottom:2.67cqw;font-size:2.17cqw}
nav{display:flex;flex-wrap:wrap;gap:10px}
button,nav a{font:inherit;font-weight:600;border:0;border-radius:99px;padding:8px 18px;background:var(--aksen);color:var(--bg);text-decoration:none;cursor:pointer}
</style></head><body>
<main><header><h1>Kirim ucapan</h1><button id="tombol" aria-controls="laci">Buka opsi</button></header>
<div id="kartu"><img id="latar" alt="">
<div id="merek">${esc(MEREK.nama)}<span id="sub">${esc(MEREK.sub)}</span></div>
<div id="isi"><div id="judul"></div><div id="teks"></div></div>
<div id="kaki">hi.donat.id</div></div>
<label>Tautan<input id="url" readonly></label>
<nav><button id="salin">Salin tautan</button><a id="wa">WhatsApp</a><a id="buka">Buka kartu</a><a id="png" target="_blank">Lihat PNG asli</a></nav></main>
<aside id="laci" aria-label="Opsi kartu"><header><h2>Opsi</h2><button id="tutup">Tutup</button></header>
${grup('Acara', Object.entries(DATA).map(([id, v], n) => kartu('k', id, v.judul.replace(/^Selamat /, ''), `<svg viewBox="0 0 100 100" aria-hidden="true">${IKONS[v.ilustrasi]}</svg>`, n === 0)).join(''), 'gulir')}
${grup('Ilustrasi utama', '', '', 'i')}
${grup('Palet', kartu('c', '', 'Bawaan', '', true) + Object.entries(WARNA).map(([n, x]) => kartu('c', n, n, palet(x))).join(''))}
${grup('Contoh ucapan', '', 'teks', 's')}
<label>Ucapanmu<textarea id="t" rows="3" maxlength="${MAKS}"${bebas ? '' : ' readonly'}></textarea></label></aside>
<script>const DATA = ${json(DATA)}, WARNA = ${json(WARNA)}, IKONS = ${json(IKONS)};${SKRIP}</script></body></html>`;
}
