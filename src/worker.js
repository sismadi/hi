import { ImageResponse, GoogleFont, cache } from '@cf-wasm/og/workerd';
import DATA, { MEREK } from './ucapan.data.js';
import { WARNA, ALIAS, latarSvg } from './gaya.js';
import { generator } from './generator.js';

const IZINKAN_TEKS_BEBAS = true; // false = hanya ucapan dari ucapan.data.js
const MAKS = 120;
const VERSI = '11'; // naikkan setelah mengubah desain atau data

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

// "selamat-tahun-baru" -> "Selamat tahun baru"; "sama--sama" -> "Sama-sama"
function rapikan(s) {
  if (!/\s/.test(s)) s = s.replace(/-+|[_+]/g, (m) => (m.length > 1 ? '-' : ' '));
  s = Array.from(s.replace(/\s+/g, ' ').trim()).slice(0, MAKS).join('');
  return s.charAt(0).toUpperCase() + s.slice(1);
}
const keSlug = (t) => encodeURIComponent(t.replace(/-/g, '--').replace(/\s+/g, '-'));

// Rute: ?<acara>/<gaya>/<warna>/<ilustrasi>/<ucapan>, "-" berarti bawaan.
// Tautan lama (?acara/ucapan&tema=..&warna=..&ilustrasi=..) tetap dikenali.
export function baca(search) {
  const [awal, ...param] = search.slice(1).split('&');
  const q = awal.replace(/=+$/, '');
  const [kategori, ...sisa] = q.split('/');
  if (!own(DATA, kategori)) return null;
  const k = DATA[kategori];
  const lama = new URLSearchParams(param.join('&'));
  const rute = sisa.length > 1; // tautan lama hanya punya satu segmen ucapan
  const [gaya, warnaMinta, ilusMinta] = rute ? sisa : ['tema', 'warna', 'ilustrasi'].map((n) => lama.get(n) ?? '');
  // segmen gaya lama (latar-1..5) dipetakan ke palet
  const warna = own(WARNA, warnaMinta ?? '') ? warnaMinta : own(ALIAS, gaya ?? '') ? ALIAS[gaya] : own(WARNA, gaya ?? '') ? gaya : '';
  const pilihIlus = ilusMinta === 'diagram' || k.set.includes(ilusMinta) ? ilusMinta : '';
  let isi = (rute ? sisa.slice(3) : sisa).join('/');
  try { isi = decodeURIComponent(isi); } catch { isi = ''; }
  if (isi === '-') isi = '';
  let teks, slug;
  if (own(k.daftar, isi)) { teks = k.daftar[isi]; slug = isi; }
  else if (isi && IZINKAN_TEKS_BEBAS) {
    teks = rapikan(isi);
    slug = keSlug(teks);
  }
  if (!teks) { slug = Object.keys(k.daftar)[0]; teks = k.daftar[slug]; }
  const t = { ...WARNA[warna || k.tema], ilus: pilihIlus || k.ilustrasi };
  const path = [kategori, '-', warna || '-', pilihIlus || '-', slug].join('/');
  return { k, t, teks, path };
}

const el = (style, children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

function gambar({ k, t, teks }) {
  const posisi = { position: 'absolute', top: 0, left: 0 };
  return el({ width: 1200, height: 630, position: 'relative', color: t.tinta }, [
    { type: 'img', props: { src: `data:image/svg+xml;base64,${btoa(latarSvg(k, t))}`, width: 1200, height: 630, style: posisi } },
    el({ position: 'absolute', top: 44, left: 108, flexDirection: 'column' }, [
      el({ fontSize: 24 }, MEREK.nama),
      el({ fontSize: 12, color: t.aksen }, MEREK.sub),
    ]),
    el({ position: 'absolute', top: 120, left: 56, width: 590, height: 420, flexDirection: 'column', justifyContent: 'center' }, [
      el({ fontFamily: 'Pacifico', fontSize: k.judul.length > 18 ? 48 : 64, lineHeight: 1.5, color: t.aksen }, k.judul),
      el({ fontSize: teks.length > 70 ? 34 : 42, lineHeight: 1.35, marginTop: 20 }, teks),
    ]),
    el({ position: 'absolute', bottom: 32, left: 56, fontSize: 26 }, 'hi.donat.id'),
  ]);
}

function halaman(url, u) {
  const { k, t } = u;
  const judul = k.judul, deskripsi = u.teks, q = u.path;
  const alamat = `${url.origin}/?${u.path}`;
  const og = `${url.origin}/og.png?${q}&v=${VERSI}`;

  const isi = `<main><img src="/og.png?${esc(u.path)}&v=${VERSI}" width="1200" height="630" alt="${esc(k.judul + '. ' + u.teks)}"></main>
<nav><button data-bagikan="${esc(alamat)}">Bagikan</button>
<a class="tombol" href="https://wa.me/?text=${encodeURIComponent(alamat)}">Kirim lewat WhatsApp</a>
<a href="/">Buat ucapan sendiri</a></nav>`;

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
body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;padding:20px;background:${t.bg};color:${t.tinta};font:18px/1.6 system-ui,sans-serif}
main{width:100%;max-width:620px}
img{display:block;width:100%;height:auto;border-radius:16px}
nav{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center}
a{color:inherit}
button,.tombol{font:inherit;font-weight:600;border:2px solid ${t.tinta};border-radius:99px;padding:8px 20px;background:${t.tinta};color:${t.bg};text-decoration:none;cursor:pointer}
</style></head><body>${isi}
<script>
document.querySelector('[data-bagikan]')?.addEventListener('click', async (e) => {
  const b = e.target, url = b.dataset.bagikan;
  try {
    if (navigator.share) await navigator.share({ url });
    else { await navigator.clipboard.writeText(url); b.textContent = 'Tautan disalin'; }
  } catch {}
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

    if (url.pathname === '/latar.svg') {
      const u = baca(url.search) ?? baca('?ulang-tahun');
      return new Response(latarSvg(u.k, u.t), {
        headers: { 'content-type': 'image/svg+xml', 'cache-control': 'public, max-age=300' },
      });
    }

    if (url.pathname !== '/') return new Response('Halaman tidak ditemukan', { status: 404 });
    const u = baca(url.search);
    const html = u ? halaman(url, u) : generator({ DATA, WARNA, MEREK, esc, MAKS, bebas: IZINKAN_TEKS_BEBAS });
    return new Response(html, {
      headers: { 'content-type': 'text/html; charset=utf-8' },
    });
  },
};
