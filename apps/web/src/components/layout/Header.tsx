// Header publik dengan navigasi responsif

import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { cn } from '../../lib/utils';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, isStaff, logout } = useAuthStore();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const publicLinks = [
    { to: '/', label: 'Beranda' },
    { to: '/jasa-usaha', label: 'Jasa & Usaha' },
    { to: '/peta', label: 'Peta Desa' },
    { to: '/profil', label: 'Profil Desa' },
    { to: '/berita', label: 'Berita' },
    { to: '/pengumuman', label: 'Pengumuman' },
    { to: '/layanan', label: 'Layanan' },
    { to: '/kontak', label: 'Kontak' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const dashboardLink = isStaff ? '/staff' : '/warga';

  return (
    <header
      className={cn(
        'relative z-50 mx-auto w-[94%] max-w-[1250px] rounded-[30px] border border-gray-100 bg-white px-4 py-3 shadow-[0_8px_35px_rgba(0,0,0,0.12)] sm:px-5',
        isHome ? 'mt-4 -mb-[86px]' : 'mt-4'
      )}
    >
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-3">
        <Link to="/" className="flex min-h-11 items-center gap-2 whitespace-nowrap text-lg font-bold">
          <span className="text-2xl text-forest-500" aria-hidden="true">✺</span>
          <span>SIPEDES</span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest-50 px-4 text-sm font-semibold text-forest-900 hover:bg-forest-100 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="public-navigation"
        >
          <span>Menu</span>
          <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <nav
          id="public-navigation"
          aria-label="Navigasi utama"
          className={cn(
            'w-full flex-col gap-1 border-t border-gray-100 pt-2 lg:order-2 lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:flex-wrap lg:justify-center lg:gap-0.5 lg:border-0 lg:pt-0',
            mobileOpen ? 'flex' : 'hidden'
          )}
        >
          {publicLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex min-h-11 items-center rounded-full px-3 text-xs font-extrabold uppercase transition-colors',
                  isActive ? 'bg-forest-50 text-forest-700' : 'text-forest-900 hover:bg-forest-50 hover:text-forest-700'
                )
              }
              end={link.to === '/'}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="order-1 ml-auto flex items-center gap-2 text-sm lg:order-3 lg:ml-0">
          {isAuthenticated ? (
            <>
              <Link to={dashboardLink} className="hidden min-h-11 items-center px-2 font-semibold text-forest-800 hover:text-forest-600 sm:flex">
                Dashboard
              </Link>
              <button onClick={handleLogout} className="min-h-11 rounded-full bg-gold-500 px-4 text-forest-950 hover:bg-gold-400">
                Keluar
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="inline-flex min-h-11 items-center px-2 font-semibold text-forest-800 hover:text-forest-600">Masuk</Link>
              <Link to="/register" className="inline-flex min-h-11 items-center rounded-full bg-gold-500 px-4 font-semibold text-forest-950 hover:bg-gold-400">Daftar</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
