CREATE TABLE IF NOT EXISTS permissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  description TEXT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS role_permissions (
  role_id INTEGER NOT NULL,
  permission_id INTEGER NOT NULL,
  PRIMARY KEY (role_id, permission_id),
  FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
  FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
);

INSERT OR IGNORE INTO roles (name, description) VALUES
  ('super_admin', 'Mengelola seluruh akun, permission, data master, dan konfigurasi'),
  ('kepala_desa', 'Memantau desa dan menyetujui dokumen sesuai kewenangan'),
  ('sekretaris_desa', 'Mengelola surat, arsip, agenda, dan administrasi umum'),
  ('kasi_pemerintahan', 'Mengelola kependudukan, verifikasi warga, dan mutasi'),
  ('kasi_kesejahteraan', 'Mengelola bansos, penerima, dan penyaluran bantuan'),
  ('kaur_keuangan', 'Mengelola APBDes, transaksi, realisasi, dan laporan keuangan'),
  ('kaur_perencanaan', 'Mengelola program kerja dan pembangunan desa'),
  ('operator_desa', 'Menginput dan memperbarui data sesuai izin');

INSERT OR IGNORE INTO permissions (code, description) VALUES
  ('accounts.view', 'Melihat daftar akun'),
  ('accounts.status', 'Mengubah status akun'),
  ('accounts.roles', 'Mengatur role akun'),
  ('accounts.delete', 'Menghapus akun'),
  ('residents.manage', 'Mengelola data kependudukan'),
  ('residents.verify', 'Memverifikasi data warga'),
  ('letters.manage', 'Mengelola administrasi surat'),
  ('letters.approve', 'Menandatangani atau menyetujui surat'),
  ('letters.templates', 'Mengelola template dan nomor surat'),
  ('finance.manage', 'Mengelola APBDes dan transaksi'),
  ('finance.approve', 'Menyetujui transaksi keuangan'),
  ('finance.reports', 'Melihat dan mengekspor laporan keuangan'),
  ('bansos.manage', 'Mengelola program dan penerima bansos'),
  ('bansos.verify', 'Memverifikasi penerima bansos'),
  ('development.manage', 'Mengelola pembangunan dan progres'),
  ('assets.manage', 'Mengelola aset desa'),
  ('internal.manage', 'Mengelola agenda dan administrasi internal'),
  ('complaints.manage', 'Mengelola pengaduan masyarakat'),
  ('public.manage', 'Mengelola konten publik');

INSERT OR IGNORE INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r JOIN permissions p
WHERE r.name = 'super_admin';

INSERT OR IGNORE INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r JOIN permissions p
WHERE r.name = 'kepala_desa'
  AND p.code IN ('accounts.view','letters.approve','finance.reports','finance.approve','bansos.verify','development.manage','complaints.manage');

INSERT OR IGNORE INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r JOIN permissions p
WHERE r.name = 'sekretaris_desa'
  AND p.code IN ('letters.manage','letters.templates','internal.manage','complaints.manage','public.manage');

INSERT OR IGNORE INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r JOIN permissions p
WHERE r.name = 'kasi_pemerintahan'
  AND p.code IN ('residents.manage','residents.verify','letters.manage','internal.manage');

INSERT OR IGNORE INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r JOIN permissions p
WHERE r.name = 'kasi_kesejahteraan'
  AND p.code IN ('bansos.manage','bansos.verify','complaints.manage');

INSERT OR IGNORE INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r JOIN permissions p
WHERE r.name = 'kaur_keuangan'
  AND p.code IN ('finance.manage','finance.approve','finance.reports');

INSERT OR IGNORE INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r JOIN permissions p
WHERE r.name = 'kaur_perencanaan'
  AND p.code IN ('development.manage','assets.manage','public.manage');

INSERT OR IGNORE INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r JOIN permissions p
WHERE r.name = 'operator_desa'
  AND p.code IN ('accounts.view','residents.manage','letters.manage','complaints.manage','public.manage');
