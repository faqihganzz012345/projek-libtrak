import { Link, useNavigate, useParams } from 'react-router-dom'
import { statusLabel } from '../data/initialBooks.js'

function DetailPage({ books, onToggleFavorite, onDelete }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const book = books.find((item) => item.id === id)

  if (!book) {
    return (
      <div className="not-found">
        <p className="eyebrow">Buku tidak ditemukan</p>
        <h1>Sepertinya buku ini tidak ada di rakmu.</h1>
        <p className="page-intro">
          Buku mungkin sudah dihapus atau tautannya tidak sesuai.
        </p>
        <Link className="button-primary" to="/explore">
          Kembali ke Jelajahi
        </Link>
      </div>
    )
  }

  const progress =
    book.totalPages > 0
      ? Math.min(100, Math.round((book.pagesRead / book.totalPages) * 100))
      : 0

  function handleDelete() {
    if (window.confirm(`Hapus "${book.title}" dari koleksimu?`)) {
      onDelete(book.id)
      navigate('/explore')
    }
  }

  return (
    <div className="detail-panel">
      <div
        className={`book-cover ${book.coverColor || 'green'}`}
        aria-hidden="true"
      >
        ▤
      </div>
      <div>
        <p className="eyebrow">Detail buku</p>
        <h1>{book.title}</h1>
        <p className="detail-author">oleh {book.author}</p>
        <div className="badge-row">
          <span className={`badge status-${book.status}`}>
            {statusLabel(book.status)}
          </span>
          <span className="badge">{book.category}</span>
          {book.favorite && <span className="badge">♥ Favorit</span>}
        </div>
        <p className="detail-description">
          {book.description || 'Belum ada catatan untuk buku ini.'}
        </p>
        <div className="detail-meta">
          <div className="meta-box">
            <span>Total halaman</span>
            <strong>{book.totalPages}</strong>
          </div>
          <div className="meta-box">
            <span>Halaman dibaca</span>
            <strong>{book.pagesRead}</strong>
          </div>
          <div className="meta-box">
            <span>Progres</span>
            <strong>{progress}%</strong>
          </div>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-label={`Progres membaca ${book.title}`}
          aria-valuenow={progress}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div className="progress-value" style={{ width: `${progress}%` }} />
        </div>
        <div className="form-actions">
          <button
            className="button-secondary"
            type="button"
            aria-pressed={book.favorite}
            onClick={() => onToggleFavorite(book.id)}
          >
            {book.favorite ? '♥ Hapus favorit' : '♡ Jadikan favorit'}
          </button>
          <button
            className="button-primary"
            type="button"
            onClick={() =>
              navigate('/manage', { state: { editBookId: book.id } })
            }
          >
            Edit buku
          </button>
          <button className="button-danger" type="button" onClick={handleDelete}>
            Hapus buku
          </button>
        </div>
      </div>
    </div>
  )
}

export default DetailPage
