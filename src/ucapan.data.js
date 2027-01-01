// Tambah kategori atau ucapan di sini. URL: /?<kategori>/<id>
export default {
  'ulang-tahun': {
    judul: 'Selamat Ulang Tahun', tema: 'terang',
    daftar: {
      berkah: 'Semoga panjang umur, sehat selalu, dan penuh berkah.',
      impian: 'Semoga tahun ini satu per satu impianmu jadi nyata.',
      bahagia: 'Bertambah usia, bertambah pula alasan untuk bahagia.',
    },
  },
  'tahun-baru': {
    judul: 'Selamat Tahun Baru', tema: 'biru',
    daftar: {
      harapan: 'Lembar baru, harapan baru. Semoga 2027 ramah padamu.',
      rezeki: 'Semoga sehat, lancar rezeki, dan damai sepanjang tahun.',
    },
  },
  'pernikahan': {
    judul: 'Selamat Menempuh Hidup Baru', tema: 'ungu',
    daftar: {
      samawa: 'Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.',
      langgeng: 'Semoga rukun, saling menguatkan, dan langgeng selamanya.',
    },
  },
  'wisuda': {
    judul: 'Selamat Wisuda', tema: 'hijau',
    daftar: {
      bangga: 'Kerja kerasmu terbayar. Bangga sekali padamu!',
      langkah: 'Semoga ilmunya bermanfaat dan langkah berikutnya dimudahkan.',
    },
  },
};

export const MEREK = { nama: 'DonatJS Learn', sub: 'JAKARTA' };

// latar: [warna awal, warna akhir]; donat: tiga warna irisan
export const TEMA = {
  biru:   { latar: ['#081a52', '#2b66b0'], tinta: '#ffffff', aksen: '#f5b942', donat: ['#f5b942', '#3aa66a', '#22a7f0'], batang: '#9cc2ff' },
  terang: { latar: ['#f4f7ff', '#d8e2ff'], tinta: '#011a6b', aksen: '#1f6fd6', donat: ['#f0b84c', '#52b47a', '#3db8ff'], batang: '#6f8fe8' },
  hijau:  { latar: ['#043b2c', '#128a63'], tinta: '#ffffff', aksen: '#ffd166', donat: ['#ffd166', '#a7e8c3', '#2ec4b6'], batang: '#b9f3d5' },
  ungu:   { latar: ['#25104f', '#6a3cb0'], tinta: '#ffffff', aksen: '#ffc2e2', donat: ['#ff8fc7', '#ffd166', '#8ecbff'], batang: '#d9c2ff' },
  merah:  { latar: ['#4a0a1c', '#b3263f'], tinta: '#ffffff', aksen: '#ffd9a0', donat: ['#ffd9a0', '#ff8c61', '#fff1e6'], batang: '#ffc4cc' },
};
