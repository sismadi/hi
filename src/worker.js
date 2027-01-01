import { ImageResponse, GoogleFont, cache } from '@cf-wasm/og/workerd';
import DATA, { TEMA, MEREK } from './ucapan.data.js';

const IZINKAN_TEKS_BEBAS = true; // false = hanya ucapan dari ucapan.data.js
const MAKS = 120;
const VERSI = '3';               // naikkan setelah mengubah desain atau data

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

// "selamat-tahun-baru" -> "Selamat tahun baru"; "sama--sama" -> "Sama-sama"
function rapikan(s) {
  if (!/\s/.test(s)) s = s.replace(/-+|[_+]/g, (m) => (m.length > 1 ? '-' : ' '));
  s = Array.from(s.replace(/\s+/g, ' ').trim()).slice(0, MAKS).join('');
  return s.charAt(0).toUpperCase() + s.slice(1);
}
const keSlug = (t) => encodeURIComponent(t.replace(/-/g, '--').replace(/\s+/g, '-'));

// "?ulang-tahun/berkah&fbclid=..." -> { kategori, isi, teks, path }
export function baca(search) {
  const [awal, ...param] = search.slice(1).split('&');
  const q = awal.replace(/=+$/, '');
  const pilihan = new URLSearchParams(param.join('&')).get('tema');
  const [kategori, ...sisa] = q.split('/');
  if (!own(DATA, kategori)) return null;
  const k = DATA[kategori];
  let isi = sisa.join('/');
  try { isi = decodeURIComponent(isi); } catch { isi = ''; }
  let teks, slug;
  if (own(k.daftar, isi)) { teks = k.daftar[isi]; slug = isi; }
  else if (isi && IZINKAN_TEKS_BEBAS) {
    teks = rapikan(isi);
    slug = keSlug(teks);
  }
  if (!teks) { slug = Object.keys(k.daftar)[0]; teks = k.daftar[slug]; }
  const tema = pilihan && own(TEMA, pilihan) ? pilihan : k.tema;
  return { k, t: TEMA[tema] ?? TEMA.biru, teks, path: `${kategori}/${slug}${tema === k.tema ? '' : `&tema=${tema}`}` };
}

const el = (style, children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

// angka tetap dari teks: ucapan berbeda, bentuk donat dan batang berbeda
function acak(teks) {
  let h = 2166136261;
  for (const c of teks) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0;
  return () => { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return h / 4294967296; };
}

function donat(cx, cy, r, tebal, warna, r1, opasitas) {
  const a = 30 + Math.floor(r1() * 25);
  const b = 20 + Math.floor(r1() * 20);
  let mulai = 0;
  return `<g transform="rotate(-90 ${cx} ${cy})" opacity="${opasitas}">` + [a, b, 100 - a - b].map((p, i) => {
    const c = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${warna[i]}" stroke-width="${tebal}" pathLength="100" stroke-dasharray="${p - 0.6} ${100.6 - p}" stroke-dashoffset="${-mulai}"/>`;
    mulai += p;
    return c;
  }).join('') + '</g>';
}

function latarSvg(t, teks) {
  const r = acak(teks);
  const batang = (x0, n, maks, op) => Array.from({ length: n }, (_, i) => {
    const h = Math.round(maks * (0.35 + r() * 0.65));
    return `<rect x="${x0 + i * 42}" y="${630 - h}" width="28" height="${h + 8}" rx="7" fill="${t.batang}" opacity="${op}"/>`;
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.latar[0]}"/><stop offset="1" stop-color="${t.latar[1]}"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<circle cx="1070" cy="120" r="250" fill="${t.batang}" opacity="0.1"/>
${donat(1070, 120, 180, 42, t.donat, r, 0.9)}
${donat(40, 630, 160, 36, t.donat, r, 0.3)}
${batang(930, 6, 220, 0.45)}${batang(30, 3, 110, 0.2)}
<circle cx="78" cy="72" r="28" fill="${t.tinta}"/>
<path d="M78 86C66 80 63 73 64 67C66 60 74 60 78 65C82 60 90 60 92 67C93 73 90 80 78 86Z" fill="${t.latar[0]}"/>
</svg>`;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

function gambar({ k, t, teks }) {
  const posisi = { position: 'absolute', top: 0, left: 0 };
  return el({ width: 1200, height: 630, position: 'relative', color: t.tinta }, [
    { type: 'img', props: { src: latarSvg(t, k.judul + teks), width: 1200, height: 630, style: posisi } },
    el({ position: 'absolute', top: 42, left: 122, flexDirection: 'column' }, [
      el({ fontSize: 28 }, MEREK.nama),
      el({ fontSize: 15, color: t.aksen }, MEREK.sub),
    ]),
    el({ ...posisi, width: 900, height: 630, flexDirection: 'column', justifyContent: 'center', padding: '120px 50px 60px' }, [
      el({ fontFamily: 'Pacifico', fontSize: k.judul.length > 22 ? 52 : 72, lineHeight: 1.5, color: t.aksen }, k.judul),
      el({ fontSize: teks.length > 70 ? 40 : 52, lineHeight: 1.35, marginTop: 20 }, teks),
    ]),
    el({ position: 'absolute', bottom: 32, left: 420, fontSize: 26 }, 'hi.donat.id'),
  ]);
}

function halaman(url, u) {
  const k = u?.k ?? DATA['ulang-tahun'];
  const t = u?.t ?? TEMA.terang;
  const judul = u ? k.judul : 'Kirim ucapan';
  const deskripsi = u ? u.teks : 'Pilih ucapan, salin tautannya, lalu kirim.';
  const q = u ? u.path : 'ulang-tahun/berkah';
  const alamat = `${url.origin}/${u ? '?' + u.path : ''}`;
  const og = `${url.origin}/og.png?${q}&v=${VERSI}`;

  const isi = u
    ? `<main><img src="/og.png?${esc(u.path)}&v=${VERSI}" width="1200" height="630" alt="${esc(k.judul + '. ' + u.teks)}"></main>
<nav><button data-bagikan="${esc(alamat)}">Bagikan</button>
<a class="tombol" href="https://wa.me/?text=${encodeURIComponent(alamat)}">Kirim lewat WhatsApp</a>
<a href="/">Buat ucapan sendiri</a></nav>`
    : `<main><h1>Kirim ucapan</h1>
<form id="buat"><label>Acara<select name="k">${Object.entries(DATA).map(([id, v]) => `<option value="${esc(id)}">${esc(v.judul)}</option>`).join('')}</select></label>
<label>Warna<select name="w"><option value="">Bawaan acara</option>${Object.keys(TEMA).map((n) => `<option>${esc(n)}</option>`).join('')}</select></label>
${IZINKAN_TEKS_BEBAS ? `<label>Ucapanmu<textarea name="t" maxlength="${MAKS}" required></textarea></label><button>Buat kartu</button>` : ''}</form>
${Object.entries(DATA).map(([id, v]) => `<h2>${esc(v.judul)}</h2><ul>${Object.entries(v.daftar).map(([s, t]) => `<li><a href="/?${esc(id)}/${esc(s)}">${esc(t)}</a></li>`).join('')}</ul>`).join('')}</main>`;

  return `<!doctype html><html lang="id"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(judul)}</title>
<meta name="description" content="${esc(deskripsi)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(judul)}">
<meta property="og:description" content="${esc(deskripsi)}">
<meta property="og:url" content="${esc(alamat)}">
<meta property="og:image" content="${esc(og)}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link href="https://fonts.googleapis.com/css2?family=Pacifico&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;padding:20px;background:linear-gradient(135deg,${t.latar[0]},${t.latar[1]}) fixed;color:${t.tinta};font:18px/1.6 system-ui,sans-serif}
main{width:100%;max-width:620px}
h1{font:400 clamp(2rem,8vw,3.4rem)/1.4 Pacifico,cursive;margin:0 0 16px}
img{display:block;width:100%;height:auto;border-radius:16px}
nav{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center}
a{color:inherit}
button,.tombol{font:inherit;font-weight:600;border:2px solid ${t.tinta};border-radius:99px;padding:8px 20px;background:${t.tinta};color:${t.latar[0]};text-decoration:none;cursor:pointer}
label{display:block;margin-bottom:12px}
select,textarea{display:block;width:100%;font:inherit;padding:10px;border-radius:8px;border:1px solid #888}
li{margin-bottom:8px}
</style></head><body>${isi}
<script>
document.querySelector('[data-bagikan]')?.addEventListener('click', async (e) => {
  const b = e.target, url = b.dataset.bagikan;
  try {
    if (navigator.share) await navigator.share({ url });
    else { await navigator.clipboard.writeText(url); b.textContent = 'Tautan disalin'; }
  } catch {}
});
document.getElementById('buat')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target.elements;
  if (f.t) location.href = '/?' + f.k.value + '/' + encodeURIComponent(f.t.value.trim().replace(/-/g, '--').replace(/\\s+/g, '-')) + (f.w.value ? '&tema=' + f.w.value : '');
});
</script></body></html>`;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/og.png') {
      const u = baca(url.search) ?? baca('?ulang-tahun/berkah');
      // kunci cache tanpa parameter tambahan dari pihak ketiga
      const kunci = new Request(`${url.origin}/og.png?${u.path}&v=${VERSI}`);
      const ada = await caches.default.match(kunci);
      if (ada) return ada;
      cache.setExecutionContext(ctx);
      const png = await ImageResponse.async(gambar(u), {
        width: 1200, height: 630, fonts: [new GoogleFont('Pacifico')],
      });
      const res = new Response(await png.arrayBuffer(), {
        headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=86400' },
      });
      ctx.waitUntil(caches.default.put(kunci, res.clone()));
      return res;
    }

    if (url.pathname !== '/') return new Response('Halaman tidak ditemukan', { status: 404 });
    return new Response(halaman(url, baca(url.search)), {
      headers: { 'content-type': 'text/html; charset=utf-8' },
    });
  },
};
