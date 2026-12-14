import { useState } from 'react'
import { BOOK_CATEGORIES, BOOK_STATUSES } from '../data/initialBooks.js'

const emptyBook = {
  title: '',
  author: '',
  category: '',
  status: 'want-to-read',
  totalPages: '',
  pagesRead: '0',
  description: '',
  favorite: false,
  coverColor: 'green',
}

function toFormValues(book) {
  if (!book) return emptyBook
  return {
    ...book,
    totalPages: String(book.totalPages ?? ''),
    pagesRead: String(book.pagesRead ?? 0),
  }
}

function ItemForm({ initialBook, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => toFormValues(initialBook))
  const [errors, setErrors] = useState({})

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    const totalPages = Number(form.totalPages)
    const pagesRead = Number(form.pagesRead)

    if (!form.title.trim()) nextErrors.title = 'Judul buku wajib diisi.'
    if (!form.author.trim()) nextErrors.author = 'Nama penulis wajib diisi.'
    if (!form.category) nextErrors.category = 'Pilih kategori buku.'
    if (!form.status) nextErrors.status = 'Pilih status membaca.'
    if (!Number.isInteger(totalPages) || totalPages < 1) {
      nextErrors.totalPages = 'Jumlah halaman harus bilangan bulat minimal 1.'
    }
    if (!Number.isInteger(pagesRead) || pagesRead < 0) {
      nextErrors.pagesRead = 'Halaman dibaca harus bilangan bulat 0 atau lebih.'
    } else if (Number.isInteger(totalPages) && pagesRead > totalPages) {
      nextErrors.pagesRead = 'Halaman dibaca tidak boleh melebihi total halaman.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onSubmit({
      ...form,
      title: form.title.trim(),
      author: form.author.trim(),
      description: form.description.trim(),
      totalPages,
      pagesRead,
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field field-wide">
          <label htmlFor="book-title">Judul buku *</label>
          <input
            id="book-title"
            name="title"
            value={form.title}
            onChange={updateField}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'title-error' : undefined}
          />
          {errors.title && (
            <p className="field-error" id="title-error">
              {errors.title}
            </p>
          )}
        </div>
        <div className="field field-wide">
          <label htmlFor="book-author">Penulis *</label>
          <input
            id="book-author"
            name="author"
            value={form.author}
            onChange={updateField}
            aria-invalid={Boolean(errors.author)}
            aria-describedby={errors.author ? 'author-error' : undefined}
          />
          {errors.author && (
            <p className="field-error" id="author-error">
              {errors.author}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="book-category">Kategori *</label>
          <select
            id="book-category"
            name="category"
            value={form.category}
            onChange={updateField}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? 'category-error' : undefined}
          >
            <option value="">Pilih kategori</option>
            {BOOK_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="field-error" id="category-error">
              {errors.category}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="book-status">Status *</label>
          <select
            id="book-status"
            name="status"
            value={form.status}
            onChange={updateField}
            aria-invalid={Boolean(errors.status)}
            aria-describedby={errors.status ? 'status-error' : undefined}
          >
            {BOOK_STATUSES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {errors.status && (
            <p className="field-error" id="status-error">
              {errors.status}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="total-pages">Total halaman *</label>
          <input
            id="total-pages"
            name="totalPages"
            type="number"
            min="1"
            step="1"
            value={form.totalPages}
            onChange={updateField}
            aria-invalid={Boolean(errors.totalPages)}
            aria-describedby={errors.totalPages ? 'total-pages-error' : undefined}
          />
          {errors.totalPages && (
            <p className="field-error" id="total-pages-error">
              {errors.totalPages}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="pages-read">Halaman dibaca</label>
          <input
            id="pages-read"
            name="pagesRead"
            type="number"
            min="0"
            step="1"
            value={form.pagesRead}
            onChange={updateField}
            aria-invalid={Boolean(errors.pagesRead)}
            aria-describedby={errors.pagesRead ? 'pages-read-error' : undefined}
          />
          {errors.pagesRead && (
            <p className="field-error" id="pages-read-error">
              {errors.pagesRead}
            </p>
          )}
        </div>
        <div className="field field-wide">
          <label htmlFor="book-description">Catatan / sinopsis</label>
          <textarea
            id="book-description"
            name="description"
            value={form.description}
            onChange={updateField}
            rows="3"
          />
        </div>
      </div>
      <div className="form-actions">
        <button className="button-primary" type="submit">
          {initialBook ? 'Simpan perubahan' : 'Tambah ke koleksi'}
        </button>
        {onCancel && (
          <button className="button-secondary" type="button" onClick={onCancel}>
            Batal
          </button>
        )}
      </div>
    </form>
  )
}

export default ItemForm
