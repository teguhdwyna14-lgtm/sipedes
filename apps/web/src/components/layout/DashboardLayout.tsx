// Dashboard layout - dengan sidebar

import { Link, NavLink, Outlet, useNavigate, Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { cn } from '../../lib/utils';

interface NavItem {
  to: string;
  label: string;
  icon: string;
  roles?: Array<'warga' | 'petugas' | 'admin'>;
}

const wargaNav: NavItem[] = [
  { to: '/warga', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { to: '/warga/permohonan', label: 'Permohonan Surat', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
  { to: '/warga/pengaduan', label: 'Pengaduan', icon: 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z' },
  { to: '/warga/dokumen', label: 'Dokumen Saya', icon: 'M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z' },
  { to: '/warga/usaha', label: 'Usaha Saya', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
  { to: '/warga/keluarga', label: 'Kartu Keluarga', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
  { to: '/warga/cari-warga', label: 'Cari Warga', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' },
  { to: '/warga/profil', label: 'Profil Saya', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
];

const staffNav: NavItem[] = [
  { to: '/staff', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { to: '/staff/verifikasi', label: 'Verifikasi Warga', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
  { to: '/staff/warga', label: 'Data Warga', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
  { to: '/staff/keluarga', label: 'Kartu Keluarga', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
  { to: '/staff/permohonan', label: 'Permohonan Surat', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
  { to: '/staff/usaha', label: 'Jasa & Usaha', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
  { to: '/staff/pengaduan', label: 'Pengaduan', icon: 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z' },
  { to: '/staff/berita', label: 'Berita', icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z' },
  { to: '/staff/pengumuman', label: 'Pengumuman', icon: 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z' },
  { to: '/staff/layanan', label: 'Jenis Layanan', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
  { to: '/staff/dokumen', label: 'Arsip Dokumen', icon: 'M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z' },
  { to: '/staff/peta', label: 'Lokasi Peta', icon: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7' },
  { to: '/staff/pengaturan', label: 'Pengaturan Desa', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
];

export function DashboardLayout({ allowedRoles }: { allowedRoles: Array<'warga' | 'petugas' | 'admin'> }) {
  const { user, isAuthenticated, logout, mustChangePassword, operationalRoles } = useAuthStore();
  const navigate = useNavigate();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }
  // Wajib ganti password awal sebelum akses dashboard
  if (mustChangePassword) {
    return <Navigate to="/force-change-password" replace />;
  }
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === 'admin' || user.role === 'petugas' ? '/staff' : '/warga'} replace />;
  }

  const navItems = allowedRoles.includes('warga') ? wargaNav : staffNav;
  const homeLink = allowedRoles.includes('warga') ? '/warga' : '/staff';
  const primaryNavItems = navItems.slice(0, 4);
  const additionalNavItems = navItems.slice(4);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const renderNavLink = (item: NavItem) => (
    <NavLink
      key={item.to}
      to={item.to}
      end={item.to === homeLink}
      onClick={(event) => {
        const menu = event.currentTarget.closest('details');
        if (menu) menu.open = false;
      }}
      className={({ isActive }) =>
        cn(
          'flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-bold transition-colors',
          isActive ? 'bg-forest-50 text-forest-700' : 'text-forest-900 hover:bg-forest-50 hover:text-forest-700'
        )
      }
    >
      <svg aria-hidden="true" className="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
      </svg>
      <span>{item.label}</span>
    </NavLink>
  );

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="relative z-30 mx-auto mt-4 w-[94%] max-w-[1250px] rounded-[30px] border border-gray-100 bg-white px-4 py-3 shadow-[0_8px_35px_rgba(0,0,0,0.12)] sm:px-5">
        <div className="flex min-h-12 flex-wrap items-center gap-3">
          <Link to="/" className="flex min-h-11 items-center gap-2 whitespace-nowrap text-lg font-bold">
            <span className="text-2xl text-forest-500" aria-hidden="true">✺</span>
            <span>
              <span className="block leading-tight">SIPEDES</span>
              <span className="block text-[10px] font-medium text-cream-600">
                {operationalRoles.join(', ') || user.role}
              </span>
            </span>
          </Link>

          <nav aria-label="Navigasi dashboard" className="hidden min-w-0 flex-1 flex-wrap items-center justify-center gap-0.5 lg:flex">
            {primaryNavItems.map(renderNavLink)}
            {additionalNavItems.length > 0 && (
              <details className="relative">
                <summary className="flex min-h-11 items-center rounded-full px-4 text-sm font-bold text-forest-900 hover:bg-forest-50">
                  Menu lainnya
                </summary>
                <div className="absolute right-0 top-full z-50 mt-2 grid w-72 gap-1 rounded-2xl border border-cream-200 bg-white p-3 shadow-xl">
                  {additionalNavItems.map(renderNavLink)}
                </div>
              </details>
            )}
          </nav>

          <details className="relative order-3 ml-auto lg:hidden">
            <summary className="flex min-h-11 items-center rounded-full bg-forest-50 px-4 text-sm font-bold text-forest-900 hover:bg-forest-100">
              Menu
            </summary>
            <nav aria-label="Menu dashboard" className="absolute right-0 top-full z-50 mt-2 grid max-h-[70vh] w-[min(20rem,85vw)] gap-1 overflow-y-auto rounded-2xl border border-cream-200 bg-white p-3 shadow-xl">
              {navItems.map(renderNavLink)}
            </nav>
          </details>

          <div className="order-2 ml-auto flex items-center gap-2 lg:order-3">
            <span className="hidden max-w-36 truncate text-sm font-semibold text-forest-900 xl:block">{user.fullName}</span>
            <Link to="/" className="hidden min-h-11 items-center px-2 text-sm font-semibold text-forest-800 hover:text-forest-600 sm:flex">
              Kembali ke Situs
            </Link>
            <button onClick={handleLogout} className="min-h-11 rounded-full bg-gold-500 px-4 text-sm font-bold text-forest-950 hover:bg-gold-400">
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="container-app w-full flex-1 py-8 sm:py-10">
        <Outlet />
      </main>

      <footer className="mt-auto bg-[#18271b] px-4 py-6 text-center text-sm text-gray-200">
        SIPEDES · Sistem Informasi dan Pelayanan Desa
      </footer>
    </div>
  );
}
