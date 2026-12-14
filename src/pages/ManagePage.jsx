import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ItemForm from '../components/ItemForm.jsx'
import { statusLabel } from '../data/initialBooks.js'

function ManagePage({ books, onAdd, onUpdate, onDelete, onToggleFavorite }) {
  const location = useLocation()
  const [editingId, setEditingId] = useState(
    location.state?.editBookId ?? '',
  )
  const [formVersion, setFormVersion] = useState(0)
  const [saveMessage, setSaveMessage] = useState('')
  const editingBook = books.find((book) => book.id === editingId)

  function handleSave(bookData) {
    if (editingBook) {
      onUpdate(editingBook.id, bookData)
      setEditingId('')
      setSaveMessage('Perubahan buku berhasil disimpan.')
      return
    }
    onAdd(bookData)
    setFormVersion((version) => version + 1)
    setSaveMessage('Buku berhasil ditambahkan ke koleksi.')
  }

  function handleDelete(book) {
    if (window.confirm(`Hapus "${book.title}" dari koleksimu?`)) {
      onDelete(book.id)
      if (book.id === editingId) setEditingId('')
    }
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Kelola bacaan</p>
          <h1>Koleksi pribadimu</h1>
          <p className="page-intro">
            Tambahkan bacaan baru, perbarui progres, atau rapikan daftar kapan
            saja.
          </p>
        </div>
      </div>
      <div className="manage-grid">
        <section className="form-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">{editingBook ? 'Mode edit' : 'Buku baru'}</p>
              <h2>{editingBook ? 'Perbarui informasi' : 'Tambah ke koleksi'}</h2>
            </div>
          </div>
          {saveMessage && (
            <p className="loading-state" role="status">
              {saveMessage}
            </p>
          )}
          {editingId && !editingBook && (
            <div className="error-state" role="alert">
              Buku yang ingin diedit sudah tidak ada. Pilih buku dari daftar
              untuk melanjutkan.
            </div>
          )}
          <ItemForm
            key={editingBook?.id ?? `new-book-${formVersion}`}
            initialBook={editingBook}
            onSubmit={handleSave}
            onCancel={editingBook ? () => setEditingId('') : undefined}
          />
        </section>
        <section>
          <div className="panel-heading">
            <div>
              <h2>Daftar buku</h2>
              <p>{books.length} buku di koleksi lokalmu</p>
            </div>
          </div>
          {books.length > 0 ? (
            <div className="manage-list">
              {books.map((book) => (
                <article className="item-card" key={book.id}>
                  <div className="item-card-top">
                    <div className="manage-book-info">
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
                  <div className="card-actions">
                    <button
                      className="button-secondary"
                      type="button"
                      onClick={() => setEditingId(book.id)}
                    >
                      Edit
                    </button>
                    <button
                      className="button-danger"
                      type="button"
                      onClick={() => handleDelete(book)}
                    >
                      Hapus
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>Rakmu masih kosong</h3>
              <p>Isi formulir untuk menambahkan buku pertama.</p>
            </div>
          )}
        </section>
      </div>
    </>
  )
}

export default ManagePage
