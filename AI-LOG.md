# AI-LOG

## Catatan implementasi

- Mengganti starter Vite dengan PustakaKu Favorit, sebuah aplikasi React
  berbahasa Indonesia untuk mengelola buku lokal.
- Menambahkan navigasi rute, komponen reusable, CRUD lokal, pencarian/filter,
  ringkasan dinamis, grafik status, progres fokus, dan rekomendasi Open Library.
- Membuat koleksi awal sepenuhnya fiktif. Rekomendasi API tidak otomatis
  disimpan ke koleksi.
- Menambahkan panduan proyek di `README.md`, `DESIGN.md`, dan `AGENTS.md`.

## Pemeriksaan manual yang disarankan

1. Tambah buku dengan judul, penulis, kategori, status, dan jumlah halaman
   valid; pastikan kartu dan statistik berubah.
2. Isi progres dengan angka negatif, pecahan, atau melebihi total; pastikan
   pesan validasi tampil dan data tidak tersimpan.
3. Edit, tandai favorit, hapus setelah konfirmasi, lalu periksa grafik dan
   ringkasan.
4. Buka URL detail yang tidak ada serta URL acak; pastikan masing-masing
   menampilkan jalur kembali yang sesuai.
5. Uji rekomendasi saat online dan offline. Offline hanya memengaruhi panel API.
6. Muat ulang halaman dan buka dua tab untuk memeriksa penyimpanan lokal dan
   sinkronisasi.

Data buku awal hanya contoh fiktif; jangan menambahkan password, token, atau
informasi pribadi.
