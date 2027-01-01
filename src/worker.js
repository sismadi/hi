import { ImageResponse, GoogleFont, cache } from '@cf-wasm/og/workerd';
import DATA, { MEREK } from './ucapan.data.js';
import { TEMA, ALIAS, WARNA, latarSvg } from './gaya.js';
import { ILUS } from './ilustrasi.js';
import { generator } from './generator.js';

const IZINKAN_TEKS_BEBAS = true; // false = hanya ucapan dari ucapan.data.js
const MAKS = 120;
const VERSI = '7';
for (const k of Object.values(DATA)) k.tema = ALIAS[k.tema] ?? k.tema;               // naikkan setelah mengubah desain atau data

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

// "selamat-tahun-baru" -> "Selamat tahun baru"; "sama--sama" -> "Sama-sama"
function rapikan(s) {
  if (!/\s/.test(s)) s = s.replace(/-+|[_+]/g, (m) => (m.length > 1 ? '-' : ' '));
  s = Array.from(s.replace(/\s+/g, ' ').trim()).slice(0, MAKS).join('');
  return s.charAt(0).toUpperCase() + s.slice(1);
}
// "." dan ".." akan dihapus browser dari path, jadi diberi akhiran "_"
const keSlug = (t) => encodeURIComponent(t.replace(/-/g, '--').replace(/\s+/g, '-').replace(/^\.\.?$/, '$&_'));
const OPSI = ['tema', 'warna', 'ilustrasi'];

// "/<acara>/<gaya>/<warna>/<ilustrasi>/<ucapan>", "-" = bawaan.
// Bentuk pendek "/<acara>" dan "/<acara>/<ucapan>" memakai semua bawaan.
export function baca(rute) {
  const bagian = rute.replace(/^\/|\/$/g, '').split('/');
  if (![1, 2, 5].includes(bagian.length)) return null;
  const kategori = bagian[0];
  const [pilihan, w = '', i = ''] = bagian.length === 5 ? bagian.slice(1, 4) : [];
  const mentah = bagian.length === 1 ? '' : bagian.at(-1);
  const warna = own(WARNA, w) ? w : '';
  const ilus = own(ILUS, i) ? i : '';
  if (!own(DATA, kategori)) return null;
  const k = DATA[kategori];
  let isi = mentah;
  try { isi = decodeURIComponent(isi); } catch { isi = ''; }
  let teks, slug;
  if (own(k.daftar, isi)) { teks = k.daftar[isi]; slug = isi; }
  else if (isi && IZINKAN_TEKS_BEBAS) {
    teks = rapikan(isi);
    slug = keSlug(teks);
  }
  if (!teks) { slug = Object.keys(k.daftar)[0]; teks = k.daftar[slug]; }
  const minta = ALIAS[pilihan] ?? pilihan;
  const tema = minta && own(TEMA, minta) ? minta : k.tema;
  const t = { ...(TEMA[tema] ?? TEMA['latar-2']), ...WARNA[warna], ilus };
  return { k, t, teks, path: susun(kategori, tema, warna, ilus, slug) };
}

const susun = (kategori, tema, warna, ilus, isi) => [kategori, tema || '-', warna || '-', ilus || '-', isi || '-'].join('/');

// "/acara/ucapan/tema/x/warna/y/ilustrasi/z" (bentuk panjang sebelumnya)
function bacaPanjang(rute) {
  const [kategori, isi, ...sisa] = rute.slice(1).split('/');
  if (!sisa.length || sisa.length % 2) return null;
  const opsi = {};
  for (let i = 0; i < sisa.length; i += 2) {
    if (!OPSI.includes(sisa[i])) return null;
    opsi[sisa[i]] = sisa[i + 1];
  }
  return baca(susun(kategori, opsi.tema, opsi.warna, opsi.ilustrasi, isi));
}

// tautan lama "/?kategori/isi&tema=x" yang sudah terlanjur dibagikan
function bacaLama(search) {
  const [awal, ...param] = search.slice(1).split('&');
  const [kategori, ...sisa] = awal.replace(/=+$/, '').split('/');
  let isi = sisa.join('/');
  try { isi = decodeURIComponent(isi); } catch { isi = ''; }
  const opsi = new URLSearchParams(param.join('&'));
  const [tema, warna, ilus] = OPSI.map((n) => encodeURIComponent(opsi.get(n) ?? ''));
  return baca(susun(kategori, tema, warna, ilus, encodeURIComponent(isi)));
}

const ruteGambar = (path) => `/og/v${VERSI}/${path}.png`;

const el = (style, children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

function gambar({ k, t, teks }) {
  const posisi = { position: 'absolute', top: 0, left: 0 };
  return el({ width: 1200, height: 630, position: 'relative', color: t.tinta }, [
    { type: 'img', props: { src: `data:image/svg+xml;base64,${btoa(latarSvg(k, t))}`, width: 1200, height: 630, style: posisi } },
    el({ position: 'absolute', top: 44, left: 122, flexDirection: 'column' }, [
      el({ fontSize: 24 }, MEREK.nama),
      el({ fontSize: 12, color: t.aksen }, MEREK.sub),
    ]),
    el({ ...posisi, width: 890, height: 630, flexDirection: 'column', justifyContent: 'center', padding: '120px 50px 60px' }, [
      el({ fontFamily: 'Pacifico', fontSize: k.judul.length > 22 ? 52 : 72, lineHeight: 1.5, color: t.aksen }, k.judul),
      el({ fontSize: teks.length > 70 ? 40 : 52, lineHeight: 1.35, marginTop: 20 }, teks),
    ]),
    el({ position: 'absolute', bottom: 32, left: 420, fontSize: 26 }, 'hi.donat.id'),
  ]);
}

function halaman(url, u) {
  const { k, t } = u;
  const judul = k.judul;
  const deskripsi = u.teks;
  const alamat = `${url.origin}/${u.path}`;
  const og = url.origin + ruteGambar(u.path);
  const isi = `<main><img src="${esc(ruteGambar(u.path))}" width="1200" height="630" alt="${esc(k.judul + '. ' + u.teks)}"></main>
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
body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;padding:20px;background:linear-gradient(135deg,${t.latar[0]},${t.latar[1]}) fixed;color:${t.tinta};font:18px/1.6 system-ui,sans-serif}
main{width:100%;max-width:620px}
img{display:block;width:100%;height:auto;border-radius:16px}
nav{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center}
a{color:inherit}
button,.tombol{font:inherit;font-weight:600;border:2px solid ${t.tinta};border-radius:99px;padding:8px 20px;background:${t.tinta};color:${t.latar[0]};text-decoration:none;cursor:pointer}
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

const tidakAda = () => new Response('Halaman tidak ditemukan', { status: 404 });
const html = (isi) => new Response(isi, { headers: { 'content-type': 'text/html; charset=utf-8' } });
const alihkan = (url, tujuan) => Response.redirect(url.origin + tujuan, 301);

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const rute = url.pathname;

    if (rute === '/') {
      const lama = url.search && bacaLama(url.search);
      if (lama) return alihkan(url, `/${lama.path}`);
      return html(generator({ DATA, TEMA, WARNA, ILUS, MEREK, esc, MAKS, bebas: IZINKAN_TEKS_BEBAS, gambarBawaan: ruteGambar(baca('ulang-tahun').path), VERSI }));
    }

    if (rute === '/og.png') {
      const u = bacaLama(url.search) ?? baca('ulang-tahun');
      return alihkan(url, ruteGambar(u.path));
    }

    const og = rute.match(/^\/og\/v\d+\/(.+)\.png$/);
    if (og) {
      const u = baca(og[1]);
      if (!u) return tidakAda();
      // kunci cache tanpa parameter tambahan dari pihak ketiga
      const kunci = new Request(url.origin + ruteGambar(u.path));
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

    const latar = rute.match(/^\/latar\/(.+)\.svg$/);
    if (latar) {
      const u = baca(latar[1]);
      if (!u) return tidakAda();
      return new Response(latarSvg(u.k, u.t), {
        headers: { 'content-type': 'image/svg+xml', 'cache-control': 'public, max-age=300' },
      });
    }

    const panjang = bacaPanjang(rute);
    if (panjang) return alihkan(url, `/${panjang.path}`);

    const u = baca(rute);
    return u ? html(halaman(url, u)) : tidakAda();
  },
};
