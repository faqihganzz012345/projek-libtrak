# PustakaKu Favorit — Design

## Tujuan

Pembaca sering lupa status bacaan dan kesulitan menemukan kembali buku
favoritnya. PustakaKu Favorit mengelola koleksi bacaan pribadi secara lokal
serta menyediakan rekomendasi publik tanpa mencampurkannya dengan koleksi.

## Pengguna dan aksi utama

Pengguna utama adalah siswa atau pembaca mandiri. Mereka dapat melihat
ringkasan dan grafik, mencari/memfilter koleksi, membuka detail, menambah,
mengedit, menghapus, mengubah status/progres, menandai favorit, dan melihat
rekomendasi Open Library.

## Fitur pembeda

Mode Fokus Baca menyorot buku berstatus sedang dibaca dan menunjukkan halaman
yang telah dibaca dibanding target total halaman. Tombol favorit tersedia
langsung pada kartu/detail, dan filter "Favorit saja" mempersempit rak dengan
cepat.

## Rute dan pemilik state

| Rute | Tanggung jawab |
| --- | --- |
| `/` | Ringkasan, kartu statistik, grafik koleksi lokal, dan progres fokus |
| `/explore` | Cari judul/penulis, filter kategori/status/favorit, rekomendasi |
| `/explore/:id` | Detail berdasarkan ID; pesan jelas jika ID tidak ada |
| `/manage` | Form tambah/edit terpadu, daftar, konfirmasi hapus |
| `/about` | Tujuan, fitur, dan privasi |
| `*` | URL tidak dikenal dan tautan ke dashboard |

`App.jsx` memiliki state utama koleksi dan menyediakan callback tambah, ubah,
hapus, dan toggle favorit kepada halaman. Halaman meneruskan data/callback ke
komponen reusable. Angka dan grafik dihitung dari koleksi yang sama, bukan
angka hardcoded.

## Model data buku

Satu buku memiliki `id`, `title`, `author`, `category`, `status`, `favorite`,
`totalPages`, `pagesRead`, `description`, dan `coverColor`. Status adalah
`want-to-read`, `reading`, atau `finished`. Data awal dan penulisnya fiktif.

## Alur data

- `App` mengambil dan menyinkronkan koleksi melalui `useLocalStorage`.
- `DashboardPage`, `ExplorePage`, `DetailPage`, dan `ManagePage` menerima
  koleksi sebagai props.
- `ItemCard` dan `SearchBar` menerima nilai terkendali dan callback; perubahan
  naik ke `App`, sehingga statistik, grafik, dan halaman lain ikut diperbarui.
- Form memvalidasi judul, penulis, kategori, status, serta bilangan dan batas
  halaman sebelum mengirim data ke halaman kelola.
- Permintaan Open Library berjalan terpisah di panel Jelajahi. Kegagalan API
  tidak mengubah atau menonaktifkan koleksi lokal.

## Rencana kerja tiga hari

1. **Hari 1 — Fondasi, rute, CRUD lokal:** kerangka halaman, navigasi, bentuk
   data, state bersama, penyimpanan lokal, serta tambah/edit/hapus.
2. **Hari 2 — Penemuan dan wawasan:** pencarian/filter, detail, hook
   `useLocalStorage`, Open Library API, Chart.js, layout responsif, Mode Fokus,
   progres halaman, dan favorit cepat.
3. **Hari 3 — Kesiapan rilis:** uji kasus normal/gagal, lint/build/preview,
   dokumentasi, dan persiapan deploy statis.

## Arah visual dan aksesibilitas

Antarmuka menggunakan palet hijau lembut dan latar terang, kartu yang
responsif, label status, navigasi mobile, label form, pesan validasi, serta
atribut ARIA untuk kontrol favorit dan progres.
