import { ImageResponse, GoogleFont, cache } from '@cf-wasm/og/workerd';
import DATA from './ucapan.data.js';

const IZINKAN_TEKS_BEBAS = true; // false = hanya ucapan dari ucapan.data.js
const MAKS = 120;
const VERSI = '1';               // naikkan setelah mengubah desain atau data

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

// "?ulang-tahun/berkah&fbclid=..." -> { kategori, isi, teks, path }
export function baca(search) {
  const q = search.slice(1).split('&')[0].replace(/=+$/, '');
  const [kategori, ...sisa] = q.split('/');
  if (!own(DATA, kategori)) return null;
  const k = DATA[kategori];
  let isi = sisa.join('/');
  try { isi = decodeURIComponent(isi); } catch { isi = ''; }
  let teks;
  if (own(k.daftar, isi)) teks = k.daftar[isi];
  else if (isi && IZINKAN_TEKS_BEBAS) {
    isi = teks = Array.from(isi.replace(/[+\s]+/g, ' ').trim()).slice(0, MAKS).join('');
  }
  if (!teks) { isi = Object.keys(k.daftar)[0]; teks = k.daftar[isi]; }
  return { k, kategori, isi, teks, path: `${kategori}/${encodeURIComponent(isi)}` };
}

const el = (style, children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });
const bulat = (ukuran, warna, posisi) =>
  el({ position: 'absolute', width: ukuran, height: ukuran, borderRadius: ukuran, backgroundColor: warna, ...posisi });

function gambar({ k, teks }) {
  return el({ width: '100%', height: '100%', backgroundColor: k.warna, color: k.tinta, position: 'relative',
    flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 90, textAlign: 'center' }, [
    bulat(260, k.aksen, { top: -90, left: -70 }),
    bulat(90, k.aksen, { top: 70, right: 100 }),
    bulat(340, k.aksen, { bottom: -190, right: -80 }),
    el({ fontFamily: 'Pacifico', fontSize: k.judul.length > 22 ? 62 : 84, lineHeight: 1.4, justifyContent: 'center' }, k.judul),
    el({ fontSize: teks.length > 70 ? 40 : 50, lineHeight: 1.4, marginTop: 30, maxWidth: 940, justifyContent: 'center' }, teks),
    el({ position: 'absolute', bottom: 36, fontSize: 28 }, 'hi.donat.id'),
  ]);
}

function halaman(url, u) {
  const k = u?.k ?? DATA['ulang-tahun'];
  const judul = u ? k.judul : 'Kirim ucapan';
  const deskripsi = u ? u.teks : 'Pilih ucapan, salin tautannya, lalu kirim.';
  const q = u ? u.path : 'ulang-tahun/berkah';
  const alamat = `${url.origin}/${u ? '?' + u.path : ''}`;
  const og = `${url.origin}/og.png?${q}&v=${VERSI}`;

  const isi = u
    ? `<main class="kartu"><h1>${esc(k.judul)}</h1><p>${esc(u.teks)}</p></main>
<nav><button data-bagikan="${esc(alamat)}">Bagikan</button>
<a class="tombol" href="https://wa.me/?text=${encodeURIComponent(alamat)}">Kirim lewat WhatsApp</a>
<a href="/">Buat ucapan sendiri</a></nav>`
    : `<main><h1>Kirim ucapan</h1>
<form id="buat"><label>Acara<select name="k">${Object.entries(DATA).map(([id, v]) => `<option value="${esc(id)}">${esc(v.judul)}</option>`).join('')}</select></label>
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
body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;padding:20px;background:${k.warna};color:${k.tinta};font:18px/1.6 system-ui,sans-serif}
main{width:100%;max-width:620px}
h1{font:400 clamp(2rem,8vw,3.4rem)/1.4 Pacifico,cursive;margin:0 0 16px}
.kartu{text-align:center;border:3px solid ${k.aksen};border-radius:24px;padding:40px 24px;overflow-wrap:anywhere}
.kartu p{font-size:1.35rem}
nav{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center}
a{color:inherit}
button,.tombol{font:inherit;font-weight:600;border:2px solid ${k.tinta};border-radius:99px;padding:8px 20px;background:${k.tinta};color:${k.warna};text-decoration:none;cursor:pointer}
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
  if (f.t) location.href = '/?' + f.k.value + '/' + encodeURIComponent(f.t.value.trim());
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
