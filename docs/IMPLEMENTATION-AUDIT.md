# Audit Awal Implementasi SIPEDES

## 1. Ringkasan Repository

Repository masih menjalankan dua lapisan aplikasi yang berbeda:

- **Lapisan lama:** Flask + SQLite di `app.py`, dengan template HTML di `templates/` dan aset di `static/`.
- **Lapisan utama modern:** Express + TypeScript + React/Vite di `apps/api/` dan `apps/web/`, dengan dukungan MySQL dan SQLite.
- Terdapat salinan proyek di `sipedes/` yang juga berisi struktur `apps/`, `database/`, `docs/`, dan package npm. Ini berpotensi menjadi duplikasi sumber dan harus dijadikan satu source of truth sebelum implementasi lanjutan.

Teknologi yang terverifikasi:

- Backend: Express 4, TypeScript, JWT, bcrypt, Multer, Zod, Helmet, CORS, dan rate limiter.
- Frontend: React 18, Vite, React Router, Zustand, Tailwind CSS, Axios.
- Database: MySQL sebagai target utama dan SQLite sebagai alternatif.
- Desktop: scaffold Electron tersedia di `apps/desktop/`.
- Mobile: scaffold Capacitor tersedia di `apps/mobile/`.
- Paket bersama: `packages/shared/` untuk tipe/utilitas bersama.

## 2. Fitur yang Sudah Ada

### Autentikasi

- Login menggunakan email atau NIK.
- Password di-hash dengan bcrypt.
- JWT digunakan untuk sesi API.
- Status akun `pending`, `active`, `rejected`, dan `disabled` diperiksa oleh middleware.
- Warga dapat registrasi, mengganti password, dan dipaksa mengganti password awal.
- Terdapat pencatatan login terakhir dan proses registrasi profil warga.

### Peran Saat Ini

Peran backend dan frontend saat ini hanya:

- `warga`
- `petugas`
- `admin`

Masih belum tersedia peran terpisah untuk Kepala Desa, Sekretaris Desa, Kasi Pemerintahan, Kasi Kesejahteraan, Kaur Keuangan, Kaur Perencanaan, dan Operator Desa.

Schema menyediakan tabel `roles` dan `user_roles`, tetapi lapisan aplikasi utamanya masih memakai kolom tunggal `users.role` sebagai sumber otorisasi. Middleware juga hanya mendukung tiga role di atas.

### Modul Fungsional

- Berita dan pengumuman.
- Pengaturan profil desa.
- Jenis layanan dan permohonan surat.
- Lampiran permohonan.
- Riwayat status permohonan.
- Pengaduan dengan tracking dan riwayat update.
- Arsip dokumen.
- Profil dan verifikasi warga.
- KK dan anggota keluarga.
- Direktori usaha dan kategori usaha.
- Moderasi usaha.
- Peta lokasi dan pencarian warga.
- Dashboard ringkas berbasis `warga`, `petugas`, dan `admin`.

### Modul Surat

Alur permohonan dasar sudah tersedia:

1. Warga membuat permohonan berdasarkan jenis layanan.
2. Permohonan memiliki nomor permohonan unik.
3. Lampiran dapat diunggah.
4. Petugas/admin dapat memperbarui status.
5. Perubahan status disimpan ke tabel riwayat.
6. Warga dapat melihat permohonan miliknya.

Namun, surat belum lengkap sebagai modul penerbitan resmi:

- Belum ada penerusan approval berdasarkan jabatan.
- Belum ada template surat yang dikelola admin.
- Belum ada nomor surat resmi dan format yang dapat dikonfigurasi.
- Belum ada produksi PDF.
- Belum ada kop surat resmi.
- Belum ada QR verification.
- Belum ada arsip surat masuk/keluar terintegrasi.
- Belum ada revisi surat yang jelas pada alur status.

## 3. Kekuatan Arsitektur

- Pemisahan route, controller, repository, middleware, dan service sudah cukup modular.
- Otorisasi backend sudah ada pada banyak endpoint.
- Pembatasan data horizontal diterapkan pada data milik warga.
- Ada migration untuk MySQL dan SQLite.
- Ada dukungan aktivitas dan notifikasi pada schema awal.
- Frontend sudah memiliki layout dashboard, role guard, sidebar, dan mobile navigation.
- Ada dokumentasi API, ERD, matriks akses, setup, dan testing.

## 4. Kekurangan dan Risiko Utama

### Keamanan dan Akses

- RBAC masih coarse-grained; tidak ada permission per modul atau aksi.
- Role tetap dibatasi pada tiga nilai di banyak type, enum database, dan route guard.
- Beberapa endpoint menerima kewenangan yang terlalu umum, misalnya petugas dapat mengakses beberapa fungsi yang seharusnya dibatasi jabatan.
- Session logout masih bersifat client-side dan tidak ada revoke token server-side.
- Belum ada CSRF protection yang kuat untuk arsitektur bearer-token.
- Pembatasan login belum terpadu pada percobaan autentikasi.
- Belum ada backup dan pemulihan database terintegrasi.

### Data dan Integritas

- Schema awal dan migration tambahan tidak semuanya konsisten dalam daftar tabel, constraint, dan urutan migrasi.
- Beberapa migration membuat tabel yang bertumpang tindih atau lebih lama.
- Password awal berbasis tanggal lahir perlu provisioning dan migrasi yang aman.
- NIK, KK, alamat, dan nomor telepon merupakan data sensitif dan perlu kebijakan minimisasi serta audit.
- Belum ada tabel khusus untuk APBDes, transaksi keuangan, bansos, pembangunan, aset, agenda internal, approval, dan konfigurasi permission.

### Surat

- Status surat belum memodelkan approval pejabat dan revisi sebagai proses yang dapat diaudit.
- Belum ada document template, document render, issuance number, signature metadata, dan QR verification.
- Belum ada test yang membuktikan lifecycle surat dari pengajuan sampai penerbitan.

### UI dan Testing

- Package web dan API memiliki script `build` dan `test`, tetapi belum ada suite Playwright/E2E yang aktif.
- Belum ada test backend yang mencakup seluruh endpoint secara menyeluruh.
- Dependency belum tersedia di workspace saat audit (`node_modules` belum terpasang).
- Banyak halaman staff masih perlu verifikasi apakah semua aksi CRUD benar-benar terhubung ke backend.

### Desktop dan Android

- Scaffold Electron dan Capacitor sudah ada, tetapi integrasi proses backend, database, installer, dan packaging belum tervalidasi.
- Belum ada konfigurasi aman untuk file database desktop.
- Belum ada pipeline build `.exe` atau APK.

## 5. Daftar Perubahan yang Disarankan

1. Tetapkan satu source of truth repository dan hilangkan ambiguitas duplikasi.
2. Tambah role operasional dan permission berbasis aksi.
3. Pisahkan identitas akun dari profil warga dan tetapkan role primary/secondary.
4. Tambah tabel permission, role_permission, dan audit log yang spesifik aksi.
5. Perluas lifecycle service request dengan approval, revisi, penerbitan, nomor surat, PDF, dan arsip.
6. Tambah modul APBDes dan keuangan.
7. Tambah modul bansos.
8. Tambah modul pembangunan, aset, dan administrasi internal.
9. Lengkapi dashboard per role.
10. Tambah endpoint contract test dan test lifecycle.
11. Selesaikan packaging desktop/mobile.
12. Tambah backup, restore, dan keamanan data sensitif.

## 6. Keputusan Arsitektur yang Direkomendasikan

- Pertahankan Express/TypeScript, React/Vite, MySQL/SQLite, dan struktur modular yang sudah ada.
- Jangan mengganti framework pada tahap ini.
- Jadikan `users.role` sebagai role utama untuk kompatibilitas, tetapi tambah `role_permissions` agar permission dapat dikonfigurasi.
- Gunakan migration incremental; jangan drop atau rewrite tabel lama.
- Gunakan tabel approval terpisah untuk alur surat agar setiap tindakan memiliki pelaku dan waktu.
- Gunakan PDF generation server-side setelah audit template dan kewenangan pejabat.
- Database desktop perlu strategi user-writable path, backup, dan migrasi yang aman.
- Mobile menggunakan API yang sama dengan web; jangan memisahkan database atau logika domain.

## 7. Rencana Tahap Implementasi

| Tahap | Cakupan | Kriteria Keluar |
|---|---|---|
| 1 | Audit dan baseline | Dokumen ini disetujui; source of truth ditetapkan |
| 2 | Role, permission, dan dashboard dasar | 9 role tersedia; permission backend diuji |
| 3 | RBAC end-to-end | Semua endpoint privat memeriksa permission; dashboard berbeda per jabatan |
| 4 | Modul surat dan arsip | Pengajuan, revisi, approval, nomor, template, PDF, QR, dan arsip berfungsi |
| 5 | Keuangan/APBDes | Pendapatan, belanja, transaksi, laporan, export, dan audit log berfungsi |
| 6 | Bansos | Kandidat, penerima, verifikasi, penyaluran, bukti, dan laporan berfungsi |
| 7 | Pembangunan, aset, dan administrasi | CRUD/progress/dokumen/audit/agenda berfungsi |
| 8 | Desktop dan Android | Build, proses backend, database lokal, upload, dan login diuji |
| 9 | Testing dan dokumentasi | Build/test/endpoint test lulus; README dan diagram diperbarui |

## 8. Status Tahap 1

Tahap 1 audit telah selesai secara dokumenter. Belum ada perubahan source code pada tahap ini.

Sebelum Tahap 2, dibutuhkan persetujuan untuk:

- Menjadikan satu folder repository sebagai source of truth.
- Mendesain 9 role operasional sesuai spesifikasi.
- Memastikan apakah role dapat saling ganda atau satu akun hanya memiliki satu role utama.
- Menentukan role yang berwenang untuk approval surat.
- Menentukan database target utama untuk pengembangan berikutnya.
