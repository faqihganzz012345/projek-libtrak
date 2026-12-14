import { useMemo, useState } from 'react'
import { Bar } from 'react-chartjs-2'
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js'
import { Link } from 'react-router-dom'
import ItemCard from '../components/ItemCard.jsx'
import StatCard from '../components/StatCard.jsx'
import { BOOK_STATUSES } from '../data/initialBooks.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

function DashboardPage({ books, onToggleFavorite }) {
  const [focusMode, setFocusMode] = useState(false)
  const counts = useMemo(
    () =>
      BOOK_STATUSES.map(
        ({ value, label }) => ({
          label,
          count: books.filter((book) => book.status === value).length,
        }),
      ),
    [books],
  )
  const readingBooks = books.filter((book) => book.status === 'reading')
  const featuredBooks = books.filter((book) => book.favorite).slice(0, 3)
  const finishedCount = books.filter((book) => book.status === 'finished').length
  const favoriteCount = books.filter((book) => book.favorite).length
  const featuredReading = readingBooks[0]
  const focusProgress = featuredReading
    ? Math.min(
        100,
        Math.round((featuredReading.pagesRead / featuredReading.totalPages) * 100),
      )
    : 0

  const chartData = {
    labels: counts.map((item) => item.label),
    datasets: [
      {
        label: 'Jumlah buku',
        data: counts.map((item) => item.count),
        backgroundColor: ['#9bb2c5', '#e7b66b', '#73a887'],
        borderRadius: 9,
        borderSkipped: false,
        maxBarThickness: 54,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1d342d',
        padding: 12,
        displayColors: false,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: { color: '#718078', font: { family: 'inherit' } },
      },
      y: {
        beginAtZero: true,
        ticks: { precision: 0, color: '#718078', stepSize: 1 },
        grid: { color: '#edf1ec' },
        border: { display: false },
      },
    },
  }

  return (
    <>
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Ruang baca pribadimu</p>
          <h1>Setiap halaman punya cerita.</h1>
          <p className="page-intro">
            Catat buku yang ingin kamu baca, ikuti progresnya, dan simpan
            bacaan favoritmu dalam satu tempat.
          </p>
        </div>
        <div className="hero-decoration" aria-hidden="true">
          📚
        </div>
      </section>

      <section className="stats-grid" aria-label="Ringkasan koleksi">
        <StatCard
          label="Total koleksi"
          value={books.length}
          caption="buku tersimpan"
          icon="▤"
        />
        <StatCard
          label="Buku favorit"
          value={favoriteCount}
          caption="pilihan istimewa"
          icon="♥"
        />
        <StatCard
          label="Sedang dibaca"
          value={readingBooks.length}
          caption="lanjutkan ceritamu"
          icon="◷"
        />
        <StatCard
          label="Sudah selesai"
          value={finishedCount}
          caption="buku dituntaskan"
          icon="✓"
        />
      </section>

      <section className="dashboard-grid">
        <article className="panel">
          <div className="panel-heading">
            <div>
              <h2>Perjalanan membacamu</h2>
              <p>Jumlah buku berdasarkan status saat ini.</p>
            </div>
            <span className="badge">{books.length} buku</span>
          </div>
          <div className="chart-wrap">
            <Bar data={chartData} options={chartOptions} />
          </div>
        </article>

        <article className={`panel focus-panel${focusMode ? ' focus-active' : ''}`}>
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Mode Fokus</p>
              <h2>Satu halaman lagi</h2>
            </div>
            <button
              className="focus-toggle"
              type="button"
              aria-pressed={focusMode}
              onClick={() => setFocusMode((active) => !active)}
            >
              {focusMode ? 'Fokus aktif' : 'Mulai fokus'}
            </button>
          </div>
          {featuredReading ? (
            <>
              <p className="muted">
                {focusMode
                  ? 'Mode fokus aktif. Selesaikan sedikit demi sedikit.'
                  : 'Progres buku yang sedang kamu baca.'}
              </p>
              <div className="focus-book">
                <div
                  className={`book-cover ${featuredReading.coverColor || 'green'}`}
                  aria-hidden="true"
                >
                  ▤
                </div>
                <div>
                  <h3>{featuredReading.title}</h3>
                  <p className="item-author">{featuredReading.author}</p>
                </div>
              </div>
              <div className="item-progress">
                <div
                  className="progress-track"
                  role="progressbar"
                  aria-label={`Progres membaca ${featuredReading.title}`}
                  aria-valuenow={focusProgress}
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  <div
                    className="progress-value"
                    style={{ width: `${focusProgress}%` }}
                  />
                </div>
                <div className="progress-meta">
                  <span>
                    {featuredReading.pagesRead} dari {featuredReading.totalPages}{' '}
                    halaman
                  </span>
                  <strong>{focusProgress}%</strong>
                </div>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <h3>Belum ada buku aktif</h3>
              <p>Ubah status salah satu buku menjadi sedang dibaca.</p>
              <Link className="text-link" to="/manage">
                Kelola koleksi
              </Link>
            </div>
          )}
        </article>
      </section>

      <div className="section-row">
        <h2>Favorit pilihanmu</h2>
        <Link className="text-link" to="/explore">
          Jelajahi koleksi →
        </Link>
      </div>
      {featuredBooks.length > 0 ? (
        <div className="book-grid">
          {featuredBooks.map((book) => (
            <ItemCard
              key={book.id}
              book={book}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>Belum ada buku favorit</h3>
          <p>Tekan ikon hati pada kartu buku untuk menyimpannya di sini.</p>
        </div>
      )}
    </>
  )
}

export default DashboardPage
