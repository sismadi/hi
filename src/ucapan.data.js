// Tambah kategori atau ucapan di sini. URL: /<kategori>/<gaya>/<warna>/<ilustrasi>/<id>
export default {
  'ulang-tahun': {
    judul: 'Selamat Ulang Tahun', tema: 'terang',
    aksen: ['balon', 'kue'],
    daftar: {
      berkah: 'Semoga panjang umur, sehat selalu, dan penuh berkah.',
      impian: 'Semoga tahun ini satu per satu impianmu jadi nyata.',
      bahagia: 'Bertambah usia, bertambah pula alasan untuk bahagia.',
    },
  },
  'tahun-baru': {
    judul: 'Selamat Tahun Baru', tema: 'biru',
    aksen: ['kembangapi', 'terompet'],
    daftar: {
      harapan: 'Lembar baru, harapan baru. Semoga 2027 ramah padamu.',
      rezeki: 'Semoga sehat, lancar rezeki, dan damai sepanjang tahun.',
    },
  },
  'pernikahan': {
    judul: 'Selamat Menempuh Hidup Baru', tema: 'ungu',
    aksen: ['cincin', 'bunga'],
    daftar: {
      samawa: 'Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.',
      langgeng: 'Semoga rukun, saling menguatkan, dan langgeng selamanya.',
    },
  },
  'wisuda': {
    judul: 'Selamat Wisuda', tema: 'hijau',
    aksen: ['toga', 'ijazah'],
    daftar: {
      bangga: 'Kerja kerasmu terbayar. Bangga sekali padamu!',
      langkah: 'Semoga ilmunya bermanfaat dan langkah berikutnya dimudahkan.',
    },
  },
  'ramadan': {
    judul: 'Marhaban ya Ramadan', tema: 'hijau',
    aksen: ['lentera', 'sabit'],
    daftar: { utama: 'Selamat menunaikan ibadah puasa, semoga penuh berkah.' },
  },
  'idulfitri': {
    judul: 'Selamat Idulfitri', tema: 'hijau',
    aksen: ['ketupat', 'bedug'],
    daftar: { utama: 'Taqabbalallahu minna wa minkum. Mohon maaf lahir dan batin.' },
  },
  'iduladha': {
    judul: 'Selamat Iduladha', tema: 'hijau',
    aksen: ['kambing', 'kabah'],
    daftar: { utama: 'Semoga ikhlas berkurban membawa berkah bagi sesama.' },
  },
  'hari-islam': {
    judul: 'Selamat Hari Besar Islam', tema: 'biru',
    aksen: ['kubah', 'bintang'],
    daftar: { utama: 'Semoga kita semakin dekat dengan kebaikan dan teladan Nabi.' },
  },
  'natal': {
    judul: 'Selamat Natal', tema: 'merah',
    aksen: ['cemara', 'bintang'],
    daftar: { utama: 'Semoga damai dan sukacita Natal menyertai keluargamu.' },
  },
  'paskah': {
    judul: 'Selamat Paskah', tema: 'ungu',
    aksen: ['salib', 'lili'],
    daftar: { utama: 'Semoga kasih dan pengharapan selalu menyertaimu.' },
  },
  'nyepi': {
    judul: 'Selamat Hari Raya Nyepi', tema: 'biru',
    aksen: ['candi', 'kamboja'],
    daftar: { utama: 'Semoga hening membawa kedamaian lahir dan batin.' },
  },
  'waisak': {
    judul: 'Selamat Hari Raya Waisak', tema: 'ungu',
    aksen: ['teratai', 'stupa'],
    daftar: { utama: 'Semoga semua makhluk hidup berbahagia.' },
  },
  'imlek': {
    judul: 'Selamat Tahun Baru Imlek', tema: 'merah',
    aksen: ['lampion', 'angpau'],
    daftar: { utama: 'Gong xi fa cai. Semoga sehat dan lancar rezeki.' },
  },
  'hut-ri': {
    judul: 'Dirgahayu Indonesia', tema: 'merah',
    aksen: ['bendera', 'umbul'],
    daftar: { utama: 'Merdeka! Semoga Indonesia makin maju dan sejahtera.' },
  },
  'pancasila': {
    judul: 'Selamat Hari Lahir Pancasila', tema: 'merah',
    aksen: ['bintang', 'pita'],
    daftar: { utama: 'Rawat persatuan, amalkan Pancasila setiap hari.' },
  },
  'pendidikan': {
    judul: 'Selamat Hari Pendidikan dan Guru', tema: 'biru',
    aksen: ['buku', 'pensil'],
    daftar: { utama: 'Terima kasih, guru, atas ilmu dan kesabaranmu.' },
  },
  'hari-ibu': {
    judul: 'Selamat Hari Ibu', tema: 'ungu',
    aksen: ['bunga', 'hati'],
    daftar: { utama: 'Terima kasih, Ibu, atas kasih yang tak pernah habis.' },
  },
  'pahlawan': {
    judul: 'Semangat Pemuda dan Pahlawan', tema: 'merah',
    aksen: ['bambu', 'bendera'],
    daftar: { utama: 'Teruskan perjuangan lewat karya terbaikmu.' },
  },
  'hari-buruh': {
    judul: 'Selamat Hari Buruh', tema: 'biru',
    aksen: ['roda', 'helm'],
    daftar: { utama: 'Hormat untuk setiap kerja keras yang menggerakkan negeri.' },
  },
  'kelahiran': {
    judul: 'Selamat atas Kelahiran Si Kecil', tema: 'terang',
    aksen: ['bintang', 'awan'],
    daftar: { utama: 'Semoga tumbuh sehat, cerdas, dan membahagiakan.' },
  },
};

export const MEREK = { nama: 'DonatJS Learn', sub: 'JAKARTA' };

// latar: [warna awal, warna akhir]; donat: tiga warna ikon aksen
export const TEMA = {
  biru:   { latar: ['#081a52', '#2b66b0'], tinta: '#ffffff', aksen: '#f5b942', donat: ['#f5b942', '#3aa66a', '#22a7f0'] },
  terang: { latar: ['#f4f7ff', '#d8e2ff'], tinta: '#011a6b', aksen: '#1f6fd6', donat: ['#f0b84c', '#52b47a', '#3db8ff'] },
  hijau:  { latar: ['#043b2c', '#128a63'], tinta: '#ffffff', aksen: '#ffd166', donat: ['#ffd166', '#a7e8c3', '#2ec4b6'] },
  ungu:   { latar: ['#25104f', '#6a3cb0'], tinta: '#ffffff', aksen: '#ffc2e2', donat: ['#ff8fc7', '#ffd166', '#8ecbff'] },
  merah:  { latar: ['#4a0a1c', '#b3263f'], tinta: '#ffffff', aksen: '#ffd9a0', donat: ['#ffd9a0', '#ff8c61', '#fff1e6'] },
};
