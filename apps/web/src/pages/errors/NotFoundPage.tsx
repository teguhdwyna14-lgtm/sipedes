// Halaman 404 - tidak ditemukan

import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="container-app flex min-h-[65vh] items-center justify-center py-10">
      <div className="card max-w-md p-8 text-center">
        <div className="mb-4 text-7xl font-bold text-forest-500">404</div>
        <h1 className="mb-3 text-2xl font-bold text-forest-900">Halaman Tidak Ditemukan</h1>
        <p className="mb-8 text-cream-700">
          Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <Link to="/" className="btn-gold">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
}
