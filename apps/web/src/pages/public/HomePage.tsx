import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { api } from '../../lib/api';
import type { News, Announcement, ServiceType } from '@sipedes/shared';
import { EmptyState, ErrorState, LoadingState } from '../../components/ui';
import { useVillageSettings } from '../../hooks/useVillageSettings';
import { formatRelative, truncate } from '../../lib/utils';

export function HomePage() {
  const { settings } = useVillageSettings();
  const villageName = settings?.village_name?.replace(/^Desa\s+/i, '') || 'Bakung Kidul';
  const [news, setNews] = useState<News[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [services, setServices] = useState<ServiceType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadContent = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [newsRes, announcementsRes, servicesRes] = await Promise.all([
        api.get('/public/news', { params: { limit: 3 } }),
        api.get('/public/announcements', { params: { limit: 3 } }),
        api.get('/public/service-types', { params: { limit: 6 } }),
      ]);

      if (!newsRes.data.success || !announcementsRes.data.success || !servicesRes.data.success) {
        throw new Error('Informasi portal belum dapat dimuat.');
      }

      setNews(newsRes.data.data?.items ?? []);
      setAnnouncements(announcementsRes.data.data?.items ?? []);
      setServices(servicesRes.data.data?.items ?? []);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message ?? err.message);
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Informasi portal belum dapat dimuat.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  return (
    <div>
      <section className="home-hero relative isolate overflow-hidden bg-[#18271b] text-white">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=2000"
          alt=""
          width={2000}
          height={1333}
          {...{ fetchpriority: 'high' }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="home-hero-overlay absolute inset-0" />
        <div className="home-hero-inner container-app relative flex items-end justify-between gap-8">
          <div className="max-w-3xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.16em]">Portal Digital Desa</span>
            <h1 className="my-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-7xl">
              Desa Tumbuh,<br />
              Warga Terhubung,<br />
              Masa Depan Maju.
            </h1>
            <p className="max-w-xl text-base leading-7 text-white sm:text-lg">
              Informasi, pelayanan administrasi, kabar kegiatan, dan ruang aspirasi warga Desa {villageName} dalam satu portal.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link to="/layanan" className="btn-gold">Jelajahi Layanan</Link>
              <Link to="/peta" className="inline-flex min-h-11 items-center px-3 font-semibold text-white underline decoration-white/60 underline-offset-4 hover:decoration-white">
                Lihat Peta Desa
              </Link>
            </div>
          </div>

          <aside className="hidden max-w-xs flex-shrink-0 rounded-2xl border border-white/30 bg-[#182a1bcc] p-7 text-white backdrop-blur-md lg:block">
            <span className="text-xs font-extrabold uppercase tracking-wide">Layanan Warga</span>
            <h2 className="my-3 text-3xl font-bold leading-tight">Lebih dekat.<br />Lebih mudah.</h2>
            <p className="text-sm leading-6 text-white/90">
              Pengajuan surat dan informasi desa tanpa harus mencari informasi dari banyak tempat.
            </p>
          </aside>
        </div>
      </section>

      <section className="flex flex-wrap justify-around gap-x-8 gap-y-3 bg-[#19271d] px-5 py-7 text-sm font-bold text-[#e5eee4]">
        <span>Pelayanan Terintegrasi</span>
        <span>Informasi Terkini</span>
        <span>Aspirasi Warga</span>
        <span>Ekonomi Lokal</span>
      </section>

      {announcements.length > 0 && (
        <section className="container-app py-8">
          <div className="rounded-2xl border border-forest-200 bg-forest-50 p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-forest-900">Pengumuman Terkini</h2>
              <Link to="/pengumuman" className="inline-flex min-h-11 items-center font-bold text-forest-700 hover:text-forest-900">
                Semua pengumuman
              </Link>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {announcements.slice(0, 2).map((announcement) => (
                <article key={announcement.id} className="rounded-xl bg-white p-4">
                  <h3 className="font-bold text-forest-900">{announcement.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-cream-700">{truncate(announcement.content, 150)}</p>
                  <p className="mt-2 text-xs text-cream-600">{formatRelative(announcement.publishedAt ?? announcement.createdAt)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-app py-12 sm:py-16">
        <div className="section-heading mx-auto mb-9 max-w-2xl text-center">
          <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-600">Jelajahi Portal</span>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-forest-900 sm:text-5xl">
            Semua kebutuhan desa,<br /><span className="text-cream-600">dalam satu tempat.</span>
          </h2>
        </div>

        <div className="home-feature-grid">
          <Link to="/layanan" className="home-feature home-feature--tall">
            <img src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1100" alt="" width={1100} height={1400} loading="lazy" decoding="async" />
            <div className="home-feature-copy">
              <small>01 / ADMINISTRASI</small>
              <h3>Pelayanan Surat</h3>
              <p>Ajukan kebutuhan administrasi desa dengan akun warga.</p>
              <span className="text-xs font-bold">Lihat layanan</span>
            </div>
          </Link>
          <Link to="/berita" className="home-feature home-feature--wide">
            <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1100" alt="" width={1100} height={700} loading="lazy" decoding="async" />
            <div className="home-feature-copy">
              <small>02 / KABAR DESA</small>
              <h3>{news[0]?.title ?? 'Berita & Kegiatan'}</h3>
              <span className="text-xs font-bold">Baca kabar terbaru</span>
            </div>
          </Link>
          <Link to="/pengumuman" className="home-feature">
            <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=700" alt="" width={700} height={500} loading="lazy" decoding="async" />
            <div className="home-feature-copy">
              <small>03 / INFORMASI</small>
              <h3>Pengumuman Desa</h3>
              <span className="text-xs font-bold">Lihat informasi</span>
            </div>
          </Link>
          <Link to="/jasa-usaha" className="home-feature">
            <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=700" alt="" width={700} height={500} loading="lazy" decoding="async" />
            <div className="home-feature-copy">
              <small>04 / USAHA WARGA</small>
              <h3>Jasa & Usaha Lokal</h3>
              <span className="text-xs font-bold">Temukan usaha warga</span>
            </div>
          </Link>
        </div>
      </section>

      <section className="container-app pb-12 sm:pb-16">
        <div className="section-heading mx-auto mb-8 max-w-2xl text-center">
          <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-600">Akses Cepat</span>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-forest-900 sm:text-4xl">
            Kenali desamu, <span className="text-cream-600">dukung sesama.</span>
          </h2>
        </div>
        <div className="quick-link-grid">
          <Link to="/jasa-usaha" className="quick-link">
            <b className="text-base text-forest-900">Jasa & Usaha Warga</b>
            <p className="mt-2 text-sm leading-6 text-cream-700">Temukan bengkel, jasa, dan usaha lokal.</p>
          </Link>
          <Link to="/pengumuman" className="quick-link">
            <b className="text-base text-forest-900">Pengumuman</b>
            <p className="mt-2 text-sm leading-6 text-cream-700">Agenda dan informasi penting desa.</p>
          </Link>
          <Link to="/profil" className="quick-link">
            <b className="text-base text-forest-900">Profil Desa</b>
            <p className="mt-2 text-sm leading-6 text-cream-700">Kenali wilayah dan pemerintahan desa.</p>
          </Link>
          <Link to="/peta" className="quick-link">
            <b className="text-base text-forest-900">Peta Desa</b>
            <p className="mt-2 text-sm leading-6 text-cream-700">Lihat lokasi dan informasi wilayah desa.</p>
          </Link>
        </div>
      </section>

      <section className="bg-cream-100 py-12 sm:py-16">
        <div className="container-app">
          {loading ? (
            <LoadingState message="Memuat berita dan layanan..." />
          ) : error ? (
            <ErrorState message={error} onRetry={loadContent} />
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
              <div>
                <div className="mb-6 flex items-center justify-between gap-3">
                  <h2 className="section-title">Berita Desa</h2>
                  <Link to="/berita" className="inline-flex min-h-11 items-center font-semibold text-forest-700 hover:text-forest-900">
                    Lihat semua
                  </Link>
                </div>
                {news.length === 0 ? (
                  <EmptyState title="Belum ada berita" />
                ) : (
                  <div className="grid gap-5 sm:grid-cols-2">
                    {news.map((item) => (
                      <Link key={item.id} to={`/berita/${item.slug}`} className="card group">
                        <div className="aspect-video bg-forest-100">
                          {item.imageUrl ? (
                            <img src={item.imageUrl} alt={item.title} width={640} height={360} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                          ) : (
                            <div className="flex h-full items-center justify-center px-4 text-sm text-forest-700">Berita Desa</div>
                          )}
                        </div>
                        <div className="p-4">
                          {item.category && <span className="badge-green mb-2">{item.category}</span>}
                          <h3 className="font-bold text-forest-900 group-hover:text-forest-700">{item.title}</h3>
                          <p className="mt-2 line-clamp-2 text-sm text-cream-700">{item.excerpt}</p>
                          <p className="mt-3 text-xs text-cream-600">{formatRelative(item.publishedAt ?? item.createdAt)}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h2 className="section-title mb-6">Layanan Surat</h2>
                <div className="card divide-y divide-cream-200">
                  {services.length === 0 ? (
                    <EmptyState title="Belum ada layanan" />
                  ) : (
                    services.map((service) => (
                      <Link key={service.id} to="/layanan" className="flex min-h-16 items-center gap-3 p-4 hover:bg-cream-50">
                        <div className="min-w-0 flex-1">
                          <div className="font-bold text-forest-900">{service.name}</div>
                          <div className="text-xs text-cream-700">Kode: {service.code}</div>
                        </div>
                        <span aria-hidden="true" className="text-xl text-forest-600">›</span>
                      </Link>
                    ))
                  )}
                </div>
                <Link to="/layanan" className="btn-primary mt-4 w-full">Ajukan Permohonan Surat</Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
