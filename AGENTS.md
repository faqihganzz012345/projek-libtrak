# Panduan untuk agen dan kontributor

- Gunakan React dengan JavaScript/JSX, Vite, Tailwind CSS, React Router DOM,
  Chart.js, native `fetch()`, dan `localStorage`.
- Jangan menambahkan TypeScript, backend/database, state library eksternal,
  UI framework besar, atau dependency baru tanpa izin.
- Pertahankan state utama koleksi pada `src/App.jsx`; teruskan data dan aksi
  melalui props/callback, jangan mengubah array state secara langsung.
- Buku contoh harus fiktif. Jangan memasukkan kredensial atau data pribadi.
- Rekomendasi Open Library tetap terpisah dari CRUD lokal dan selalu memiliki
  kondisi loading, sukses, dan error.
- Pertahankan pesan error yang jelas, validasi formulir, navigasi keyboard,
  dan layout mobile.
- Perubahan fitur perlu melewati `npm run lint` dan `npm run build`.
