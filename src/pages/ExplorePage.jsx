import { useEffect, useMemo, useState } from 'react'
import ItemCard from '../components/ItemCard.jsx'
import SearchBar from '../components/SearchBar.jsx'

function RecommendationsPanel() {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadRecommendations() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(
          'https://openlibrary.org/search.json?q=fiction+books&limit=6',
          { signal: controller.signal },
        )
        if (!response.ok) {
          throw new Error(`Layanan rekomendasi merespons ${response.status}.`)
        }

        const data = await response.json()
        setRecommendations(
          (Array.isArray(data.docs) ? data.docs : [])
            .filter((book) => book.key && book.title)
            .slice(0, 6),
        )
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(
            'Rekomendasi belum dapat dimuat. Coba lagi saat koneksi internet tersedia.',
          )
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadRecommendations()
    return () => controller.abort()
  }, [])

  return (
    <section className="recommendation-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Dari Open Library</p>
          <h2>Temukan bacaan berikutnya</h2>
          <p>Rekomendasi publik terpisah dari koleksi lokalmu.</p>
        </div>
        <span className="badge">API publik</span>
      </div>
      {loading && (
        <p className="loading-state" role="status">
          Sedang mencari rekomendasi buku...
        </p>
      )}
      {!loading && error && (
        <p className="error-state" role="alert">
          {error}
        </p>
      )}
      {!loading && !error && recommendations.length === 0 && (
        <p className="loading-state">Belum ada rekomendasi yang tersedia.</p>
      )}
      {!loading && !error && recommendations.length > 0 && (
        <div className="recommendation-grid">
          {recommendations.map((book) => (
            <article className="recommendation-card" key={book.key}>
              <h3>{book.title}</h3>
              <p>{book.author_name?.slice(0, 2).join(', ') || 'Penulis tidak diketahui'}</p>
              <small>
                {book.first_publish_year
                  ? `Terbit pertama ${book.first_publish_year}`
                  : 'Tahun terbit tidak tersedia'}
              </small>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

function ExplorePage({ books, onToggleFavorite }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('')
  const [favoritesOnly, setFavoritesOnly] = useState(false)

  const filteredBooks = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()

    return books.filter((book) => {
      const matchesSearch =
        !query ||
        book.title.toLocaleLowerCase().includes(query) ||
        book.author.toLocaleLowerCase().includes(query)

      return (
        matchesSearch &&
        (!category || book.category === category) &&
        (!status || book.status === status) &&
        (!favoritesOnly || book.favorite)
      )
    })
  }, [books, category, favoritesOnly, search, status])

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Rak bacaan</p>
          <h1>Jelajahi koleksimu</h1>
          <p className="page-intro">
            Cari berdasarkan judul atau penulis, lalu persempit daftar dengan
            kategori, status, dan favorit.
          </p>
        </div>
      </div>
      <SearchBar
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        status={status}
        onStatusChange={setStatus}
        favoritesOnly={favoritesOnly}
        onFavoritesOnlyChange={setFavoritesOnly}
      />
      <div className="results-line" aria-live="polite">
        <span>
          {filteredBooks.length} dari {books.length} buku
        </span>
        {(search || category || status || favoritesOnly) && (
          <button
            className="text-link"
            type="button"
            onClick={() => {
              setSearch('')
              setCategory('')
              setStatus('')
              setFavoritesOnly(false)
            }}
          >
            Hapus filter
          </button>
        )}
      </div>
      {filteredBooks.length > 0 ? (
        <div className="book-grid">
          {filteredBooks.map((book) => (
            <ItemCard
              key={book.id}
              book={book}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-symbol" aria-hidden="true">
            ◌
          </div>
          <h2>Buku tidak ditemukan</h2>
          <p>Coba kata kunci atau filter yang berbeda.</p>
        </div>
      )}
      <RecommendationsPanel />
    </>
  )
}

export default ExplorePage
