import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="not-found">
      <p className="not-found-code">404</p>
      <p className="eyebrow">Halaman tidak ditemukan</p>
      <h1>Alamat ini bukan bagian dari rak kami.</h1>
      <p className="page-intro">
        Periksa kembali URL atau kembali ke dashboard untuk melanjutkan.
      </p>
      <Link className="button-primary" to="/">
        Kembali ke Dashboard
      </Link>
    </div>
  )
}

export default NotFoundPage
