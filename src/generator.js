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
}

function perbarui() {
  const kat = nilai('k'), k = DATA[kat];
  const tema = nilai('w') || k.tema;
  const warna = nilai('c'), ilus = nilai('i');
  const t = Object.assign({}, TEMA[tema], WARNA[warna]);
  const asli = $('t').value.replace(/\s+/g, ' ').trim();
  const id = Object.keys(k.daftar).find((i) => k.daftar[i] === asli);
  const teks = id ? asli : kapital(asli) || Object.values(k.daftar)[0];
  for (const r of document.getElementsByName('s')) r.checked = r.value === id;
  const slug = id || (asli ? keSlug(teks) : Object.keys(k.daftar)[0]);
  const rute = [kat, tema === k.tema ? '-' : tema, warna || '-', ilus || '-'].join('/');
  const path = rute + '/' + slug;
  const url = location.origin + '/?' + path;

  const latar = '/latar.svg?' + rute + '/-';
  if ($('latar').getAttribute('src') !== latar) $('latar').src = latar;
  $('kartu').style.color = t.tinta;
  $('sub').style.color = $('judul').style.color = t.aksen;
  $('judul').textContent = k.judul;
  $('judul').style.fontSize = (k.judul.length > 22 ? 52 : 72) / 12 + 'cqw';
  $('teks').textContent = teks;
  $('teks').style.fontSize = (teks.length > 70 ? 40 : 52) / 12 + 'cqw';
  $('url').value = url;
  $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(url);
  $('buka').href = url;
  $('png').href = '/og.png?' + path;
  $('salin').textContent = 'Salin tautan';
}

function saring() {
  const set = DATA[nilai('k')].aksen;
  for (const r of document.getElementsByName('i')) {
    r.parentElement.hidden = !['', 'diagram', ...set].includes(r.value);
    if (r.value === '') r.checked = true;
  }
}
function laci(buka) {
  document.body.classList.toggle('terbuka', buka);
  $('atur').setAttribute('aria-expanded', buka);
  (buka ? $('tutup') : $('atur')).focus({ preventScroll: true });
}
$('atur').addEventListener('click', () => laci(!document.body.classList.contains('terbuka')));
$('tutup').addEventListener('click', () => laci(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('terbuka')) laci(false); });
document.addEventListener('change', (e) => {
  const n = e.target.name;
  if (!n) return;
  if (n === 'k') { isiDaftar(); saring(); }
  if (n === 's') $('t').value = DATA[nilai('k')].daftar[e.target.value];
  perbarui();
});
$('t').addEventListener('input', perbarui);
$('salin').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('url').value); $('salin').textContent = 'Tautan disalin'; }
  catch { $('url').select(); }
});
isiDaftar();
saring();
perbarui();
`;

export function generator({ DATA, TEMA, WARNA, ILUS, DEFS, MEREK, esc, MAKS, bebas }) {
  const json = (v) => JSON.stringify(v).replace(/</g, '\\u003c');
  const ikon = (n) => ILUS[n] ? `<svg viewBox="0 0 100 100" aria-hidden="true">${ILUS[n]}</svg>` : '';
  const warnai = (x) => x ? `<i style="background:linear-gradient(135deg,${x.latar[0]},${x.latar[1]})"><b style="background:${x.aksen}"></b></i>` : '';
  const kartu = (name, v, teks, gbr = '', pilih = false) => `<label><input type="radio" name="${name}" value="${esc(v)}"${pilih ? ' checked' : ''}><span>${gbr}${esc(teks)}</span></label>`;
  const grup = (judul, isi, kelas = '', id = '') => `<fieldset><legend>${judul}</legend><div class="opsi ${kelas}"${id ? ` id="${id}"` : ''}>${isi}</div></fieldset>`;
  return `<!doctype html><html lang="id"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kirim ucapan</title>
<meta property="og:title" content="Kirim ucapan">
<meta property="og:image" content="https://hi.donat.id/og.png?ulang-tahun">
<link href="https://fonts.googleapis.com/css2?family=Pacifico&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}
body{margin:0;padding:20px;background:#0d1533;color:#fff;font:16px/1.5 system-ui,sans-serif}
main{max-width:760px;margin:auto}
header{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px}
[hidden]{display:none!important}
#laci{position:fixed;top:0;right:0;bottom:0;width:min(340px,88vw);overflow-y:auto;overscroll-behavior:contain;padding:16px;background:#111b45;border-left:1px solid #34407a;transform:translateX(100%);visibility:hidden;transition:transform .2s,visibility .2s}
.terbuka #laci{transform:none;visibility:visible}
@media(min-width:900px){.terbuka{padding-right:360px}}
@media(prefers-reduced-motion:reduce){#laci{transition:none}}
h1{font:400 2rem Pacifico,cursive;margin:0}
label{display:block;margin-bottom:12px}
textarea,input:not([type=radio]){display:block;width:100%;font:inherit;padding:10px;border-radius:8px;border:1px solid #889}
fieldset{border:0;margin:0 0 14px;padding:0;min-width:0}
legend{margin-bottom:6px;padding:0}
.opsi{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px;padding:3px}
.gulir{max-height:232px;overflow-y:auto}
.teks{grid-template-columns:1fr}
.opsi label{margin:0;position:relative;cursor:pointer}
.opsi input{position:absolute;opacity:0}
.opsi span{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;height:100%;padding:8px 6px;border:2px solid #34407a;border-radius:10px;background:#172150;font-size:13px;line-height:1.25;text-align:center}
.teks span{align-items:start;text-align:left;font-size:14px}
.opsi input:checked+span{border-color:#f5b942;background:#26326e}
.opsi input:focus-visible+span{outline:2px solid #fff}
.opsi svg{width:44px;height:44px}
.opsi i{position:relative;width:100%;height:34px;border-radius:6px}
.opsi b{position:absolute;right:5px;bottom:5px;width:12px;height:12px;border-radius:50%}
#kartu{position:relative;aspect-ratio:1200/630;container-type:inline-size;overflow:hidden;border-radius:12px}
#kartu>*{position:absolute}
#latar{inset:0;width:100%;height:100%}
#merek{left:10.17cqw;top:3.67cqw;font-size:2cqw;line-height:1.25}
#sub{display:block;font-size:1cqw}
#isi{left:4.17cqw;width:65.8cqw;top:10cqw;bottom:5cqw;display:flex;flex-direction:column;justify-content:center;overflow-wrap:anywhere}
#judul{font-family:Pacifico,cursive;line-height:1.5}
#teks{line-height:1.35;margin-top:1.67cqw}
#kaki{left:35cqw;bottom:2.67cqw;font-size:2.17cqw}
nav{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
button,nav a{font:inherit;font-weight:600;border:0;border-radius:99px;padding:8px 18px;background:#fff;color:#0d1533;text-decoration:none;cursor:pointer}
</style></head><body><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${DEFS}</defs></svg><main>
<header><h1>Kirim ucapan</h1><button id="atur" aria-controls="laci" aria-expanded="false">Ubah pilihan</button></header>
<aside id="laci" aria-label="Pilihan kartu"><header><strong>Pilihan kartu</strong><button id="tutup">Tutup</button></header>
${grup('Acara', Object.entries(DATA).map(([id, v], n) => kartu('k', id, v.judul.replace(/^Selamat /, ''), ikon(v.ilustrasi), n === 0)).join(''), 'gulir')}
${grup('Gaya', kartu('w', '', 'Bawaan acara', '', true) + Object.keys(TEMA).map((n) => kartu('w', n, n, warnai(TEMA[n]))).join(''))}
${grup('Warna', kartu('c', '', 'Bawaan gaya', '', true) + Object.keys(WARNA).map((n) => kartu('c', n, n, warnai(WARNA[n]))).join(''))}
${grup('Ilustrasi', kartu('i', '', 'Bawaan acara', '', true) + Object.keys(ILUS).map((n) => kartu('i', n, n, ikon(n))).join('') + kartu('i', 'diagram', 'Diagram donat', ikon('donat')), 'gulir')}
${grup('Contoh ucapan', '', 'teks', 's')}
<label>Ucapanmu<textarea id="t" rows="3" maxlength="${MAKS}"${bebas ? '' : ' readonly'}></textarea></label></aside>
<section id="pratinjau"><div id="kartu"><img id="latar" alt="">
<div id="merek">${esc(MEREK.nama)}<span id="sub">${esc(MEREK.sub)}</span></div>
<div id="isi"><div id="judul"></div><div id="teks"></div></div>
<div id="kaki">hi.donat.id</div></div>
<label>Tautan<input id="url" readonly></label>
<nav><button id="salin">Salin tautan</button><a id="wa">WhatsApp</a><a id="buka">Buka kartu</a><a id="png" target="_blank">Lihat PNG asli</a></nav></section>
</main>
<script>const DATA = ${json(DATA)}, TEMA = ${json(TEMA)}, WARNA = ${json(WARNA)};${SKRIP}</script></body></html>`;
}
