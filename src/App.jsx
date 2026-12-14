import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar.jsx'
import AboutPage from './pages/AboutPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import DetailPage from './pages/DetailPage.jsx'
import ExplorePage from './pages/ExplorePage.jsx'
import ManagePage from './pages/ManagePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import { initialBooks } from './data/initialBooks.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'

function App() {
  const [books, setBooks, storageError] = useLocalStorage(
    'pustakaku-favorit-books',
    initialBooks,
  )

  function addBook(book) {
    const id =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `book-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

    setBooks((currentBooks) => [...currentBooks, { ...book, id }])
  }

  function updateBook(id, changes) {
    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book.id === id ? { ...book, ...changes } : book,
      ),
    )
  }

  function deleteBook(id) {
    setBooks((currentBooks) => currentBooks.filter((book) => book.id !== id))
  }

  function toggleFavorite(id) {
    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book.id === id ? { ...book, favorite: !book.favorite } : book,
      ),
    )
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="page-container">
          {storageError && (
            <p className="storage-warning" role="alert">
              Penyimpanan browser bermasalah: {storageError} Perubahan saat ini
              mungkin tidak tersimpan setelah halaman ditutup.
            </p>
          )}
          <Routes>
            <Route
              path="/"
              element={<DashboardPage books={books} onToggleFavorite={toggleFavorite} />}
            />
            <Route
              path="/explore"
              element={
                <ExplorePage books={books} onToggleFavorite={toggleFavorite} />
              }
            />
            <Route
              path="/explore/:id"
              element={
                <DetailPage
                  books={books}
                  onToggleFavorite={toggleFavorite}
                  onDelete={deleteBook}
                />
              }
            />
            <Route
              path="/manage"
              element={
                <ManagePage
                  books={books}
                  onAdd={addBook}
                  onUpdate={updateBook}
                  onDelete={deleteBook}
                  onToggleFavorite={toggleFavorite}
                />
              }
            />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <footer className="site-footer">
          <span>PustakaKu Favorit</span>
          <span>Koleksi bacaanmu, tersimpan di perangkat ini.</span>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
