// Footer publik

import { Link } from 'react-router-dom';
import { useVillageSettings } from '../../hooks/useVillageSettings';

export function Footer() {
  const { settings } = useVillageSettings();
  const villageName = settings?.village_name?.replace(/^Desa\s+/i, '') || 'Bakung Kidul';

  return (
    <footer className="mt-auto bg-[#18271b] text-white">
      <div className="container-app py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Identitas */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl text-forest-300" aria-hidden="true">✺</span>
              <div>
                <div className="font-display font-bold text-white">SIPEDES</div>
                <div className="text-xs text-gray-300">Desa {villageName}</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-300">
              {settings?.address ?? '-'}
              <br />
              {settings?.district}, {settings?.regency}
              <br />
              {settings?.province} {settings?.postal_code}
            </p>
          </div>

          {/* Tautan */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Tautan</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="inline-flex min-h-11 items-center transition-colors hover:text-forest-300">Beranda</Link></li>
              <li><Link to="/profil" className="inline-flex min-h-11 items-center transition-colors hover:text-forest-300">Profil Desa</Link></li>
              <li><Link to="/berita" className="inline-flex min-h-11 items-center transition-colors hover:text-forest-300">Berita</Link></li>
              <li><Link to="/pengumuman" className="inline-flex min-h-11 items-center transition-colors hover:text-forest-300">Pengumuman</Link></li>
              <li><Link to="/layanan" className="inline-flex min-h-11 items-center transition-colors hover:text-forest-300">Layanan Surat</Link></li>
              <li><Link to="/kontak" className="inline-flex min-h-11 items-center transition-colors hover:text-forest-300">Kontak</Link></li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Kontak</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <svg aria-hidden="true" className="mt-0.5 h-4 w-4 text-forest-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{settings?.phone ?? '-'}</span>
              </li>
              <li className="flex items-start gap-2">
                <svg aria-hidden="true" className="mt-0.5 h-4 w-4 text-forest-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>{settings?.email ?? '-'}</span>
              </li>
              <li className="flex items-start gap-2">
                <svg aria-hidden="true" className="mt-0.5 h-4 w-4 text-forest-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{settings?.working_hours ?? 'Senin-Jumat: 08.00-15.00'}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/20 pt-6 text-center text-xs text-gray-300">
          <p>&copy; {new Date().getFullYear()} Pemerintah Desa {villageName}. Dikembangkan untuk tujuan akademik.</p>
          <p className="mt-1">SIPEDES - Sistem Informasi dan Pelayanan Desa</p>
        </div>
      </div>
    </footer>
  );
}
