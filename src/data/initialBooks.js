export const BOOK_CATEGORIES = [
  'Fiksi',
  'Fantasi',
  'Misteri',
  'Sains',
  'Sejarah',
  'Pengembangan Diri',
]

export const BOOK_STATUSES = [
  { value: 'want-to-read', label: 'Ingin dibaca' },
  { value: 'reading', label: 'Sedang dibaca' },
  { value: 'finished', label: 'Selesai' },
]

export const initialBooks = [
  {
    id: 'book-001',
    title: 'Peta Bintang di Ujung Kota',
    author: 'Nara Wicaksana',
    category: 'Fantasi',
    status: 'reading',
    favorite: true,
    totalPages: 280,
    pagesRead: 126,
    description:
      'Kisah fiktif tentang seorang pembuat peta muda yang menemukan jalur rahasia di antara rasi bintang.',
    coverColor: 'blue',
  },
  {
    id: 'book-002',
    title: 'Kedai Kopi Hari Minggu',
    author: 'Mira Puspita',
    category: 'Fiksi',
    status: 'finished',
    favorite: true,
    totalPages: 224,
    pagesRead: 224,
    description:
      'Cerita rekaan hangat tentang persahabatan, percakapan kecil, dan kesempatan untuk memulai lagi.',
    coverColor: 'pink',
  },
  {
    id: 'book-003',
    title: 'Rahasia Rumah Kaca',
    author: 'Bima Adinata',
    category: 'Misteri',
    status: 'want-to-read',
    favorite: false,
    totalPages: 312,
    pagesRead: 0,
    description:
      'Sebuah misteri fiktif yang dimulai saat surat tanpa nama ditemukan di rumah kaca tua.',
    coverColor: 'green',
  },
  {
    id: 'book-004',
    title: 'Atlas Kecil Penjelajah Waktu',
    author: 'Laras Mahendra',
    category: 'Fantasi',
    status: 'reading',
    favorite: false,
    totalPages: 196,
    pagesRead: 58,
    description:
      'Petualangan khayalan tentang atlas yang membawa pembacanya ke berbagai masa.',
    coverColor: 'purple',
  },
  {
    id: 'book-005',
    title: 'Kebun di Atas Awan',
    author: 'Damar Prasetya',
    category: 'Fiksi',
    status: 'finished',
    favorite: false,
    totalPages: 248,
    pagesRead: 248,
    description:
      'Dongeng rekaan tentang sebuah kebun terapung yang menyimpan benih tanaman ajaib.',
    coverColor: 'yellow',
  },
  {
    id: 'book-006',
    title: 'Eksperimen Saku untuk Hari Hujan',
    author: 'Sena Kartika',
    category: 'Sains',
    status: 'want-to-read',
    favorite: true,
    totalPages: 164,
    pagesRead: 0,
    description:
      'Kumpulan eksperimen sains sederhana untuk dilakukan di rumah dengan bahan sehari-hari.',
    coverColor: 'green',
  },
]

export const statusLabel = (status) =>
  BOOK_STATUSES.find((item) => item.value === status)?.label ?? status
