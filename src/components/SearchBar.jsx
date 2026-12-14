import { BOOK_CATEGORIES, BOOK_STATUSES, statusLabel } from '../data/initialBooks.js'

function SearchBar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
  favoritesOnly,
  onFavoritesOnlyChange,
}) {
  return (
    <section className="search-panel" aria-label="Cari dan filter buku">
      <div className="search-controls">
        <div className="field">
          <label htmlFor="book-search">Cari buku</label>
          <input
            className="search-input"
            id="book-search"
            type="search"
            placeholder="Judul atau nama penulis..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="category-filter">Kategori</label>
          <select
            id="category-filter"
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            <option value="">Semua kategori</option>
            {BOOK_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="status-filter">Status baca</label>
          <select
            id="status-filter"
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
          >
            <option value="">Semua status</option>
            {BOOK_STATUSES.map((item) => (
              <option key={item.value} value={item.value}>
                {statusLabel(item.value)}
              </option>
            ))}
          </select>
        </div>
        <label className="favorite-filter" htmlFor="favorites-only">
          <input
            id="favorites-only"
            type="checkbox"
            checked={favoritesOnly}
            onChange={(event) => onFavoritesOnlyChange(event.target.checked)}
          />
          Favorit saja
        </label>
      </div>
    </section>
  )
}

export default SearchBar
