function AboutPage() {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Tentang proyek</p>
          <h1>Membaca, satu cerita pada satu waktu.</h1>
          <p className="page-intro">
            PustakaKu Favorit adalah perpustakaan digital pribadi untuk
            membantu pembaca mengingat bacaan dan menikmati prosesnya.
          </p>
        </div>
      </div>
      <section className="about-grid">
        <article className="about-point">
          <span className="stat-icon" aria-hidden="true">
            ▤
          </span>
          <h2>Kenali progresmu</h2>
          <p>
            Catat buku yang ingin dibaca, sedang dibaca, atau sudah selesai.
            Ringkasan dan grafik mengikuti koleksi lokalmu.
          </p>
        </article>
        <article className="about-point">
          <span className="stat-icon" aria-hidden="true">
            ♥
          </span>
          <h2>Favorit cepat</h2>
          <p>
            Tandai buku dengan satu tombol, lalu gunakan filter Favorit Saja
            untuk menemukan pilihanmu.
          </p>
        </article>
        <article className="about-point">
          <span className="stat-icon" aria-hidden="true">
            ◷
          </span>
          <h2>Mode Fokus Baca</h2>
          <p>
            Lihat halaman yang sudah dibaca dan progres menuju halaman terakhir
            buku yang sedang kamu nikmati.
          </p>
        </article>
      </section>
      <section className="about-panel">
        <h2>Privasi dan informasi pembuat</h2>
        <p>
          Koleksi disimpan di localStorage pada browser/perangkat ini. Data
          rekomendasi Open Library ditampilkan terpisah dan tidak otomatis
          ditambahkan ke koleksi. Proyek ini dibuat sebagai latihan belajar
          React; tidak ada nama, kontak, atau data pribadi pembuat yang
          ditampilkan.
        </p>
        <ul>
          <li>Contoh judul dan penulis di koleksi awal bersifat fiktif.</li>
          <li>
            Menghapus data browser dapat menghapus koleksi lokal. Buat salinan
            sendiri jika ingin menyimpan catatan di luar aplikasi.
          </li>
          <li>
            Rekomendasi publik memerlukan koneksi internet, tetapi fitur koleksi
            lokal tetap bisa digunakan saat API tidak tersedia.
          </li>
        </ul>
      </section>
    </>
  )
}

export default AboutPage
