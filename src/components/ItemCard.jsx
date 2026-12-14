import { Link } from 'react-router-dom'
import { statusLabel } from '../data/initialBooks.js'

function ItemCard({ book, onToggleFavorite, onEdit, onDelete }) {
  const progress =
    book.totalPages > 0
      ? Math.min(100, Math.round((book.pagesRead / book.totalPages) * 100))
      : 0

  return (
    <article className="item-card">
      <div className="item-card-top">
        <div
          className={`book-cover ${book.coverColor || 'green'}`}
          aria-hidden="true"
        >
          ▤
        </div>
        <button
          className={`favorite-button${book.favorite ? ' is-favorite' : ''}`}
          type="button"
          aria-label={
            book.favorite
              ? `Hapus ${book.title} dari favorit`
              : `Tandai ${book.title} sebagai favorit`
          }
          aria-pressed={book.favorite}
          onClick={() => onToggleFavorite(book.id)}
        >
          {book.favorite ? '♥' : '♡'}
        </button>
      </div>
      <h3>
        <Link className="text-link" to={`/explore/${book.id}`}>
          {book.title}
        </Link>
      </h3>
      <p className="item-author">{book.author}</p>
      <div className="badge-row">
        <span className={`badge status-${book.status}`}>
          {statusLabel(book.status)}
        </span>
        <span className="badge">{book.category}</span>
      </div>
      {book.status === 'reading' && (
        <div className="item-progress">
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
          <div className="progress-meta">
            <span>{book.pagesRead} halaman</span>
            <span>{progress}%</span>
          </div>
        </div>
      )}
      {(onEdit || onDelete) && (
        <div className="card-actions">
          {onEdit && (
            <button className="button-secondary" type="button" onClick={onEdit}>
              Edit
            </button>
          )}
          {onDelete && (
            <button className="button-danger" type="button" onClick={onDelete}>
              Hapus
            </button>
          )}
        </div>
      )}
    </article>
  )
}

export default ItemCard
