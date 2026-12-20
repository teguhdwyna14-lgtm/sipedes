# Rencana Implementasi Tahap 2 - RBAC Operasional

## Ringkasan

Tahap ini menambah role operasional dan permission backend tanpa menghapus tiga role kompatibilitas lama:

- `warga`
- `petugas`
- `admin`

Role operasional tambahan:

- `super_admin`
- `kepala_desa`
- `sekretaris_desa`
- `kasi_pemerintahan`
- `kasi_kesejahteraan`
- `kaur_keuangan`
- `kaur_perencanaan`
- `operator_desa`

Satu akun dapat memiliki lebih dari satu role operasional. Role utama lama tetap dipakai sebagai kompatibilitas routing dan proteksi vertikal.

## Langkah Implementasi

### 1. [Plan:2.1] Schema permission

- Tambah tabel `permissions`.
- Tambah tabel `role_permissions`.
- Daftarkan role operasional.
- Petakan role ke permission awal.

Bukti: `database/migrations/mysql/004_operational_roles_permissions.sql`, `database/migrations/sqlite/004_operational_roles_permissions.sql`.

### 2. [Plan:2.2] Identitas otorisasi

- Tambah `roles` dan `permissions` ke JWT.
- Muat role dan permission saat login, registrasi, dan profil.
- Tambah middleware `requirePermission` dan `requireOperationalRole`.

Bukti: `apps/api/src/types/auth.ts`, `apps/api/src/middleware/auth.ts`, `apps/api/src/services/authService.ts`, `apps/api/src/repositories/roleRepository.ts`.

### 3. [Plan:2.3] Pengaturan akun

- Super Admin dapat melihat master role dan permission.
- Super Admin dapat mengganti satu atau lebih role operasional akun.
- Perubahan role dicatat pada activity log.

Bukti: `apps/api/src/controllers/userController.ts`, `apps/api/src/routes/userRoutes.ts`.

### 4. [Plan:2.4] Identitas frontend

- Simpan role operasional dan permission pada auth store.
- Tampilkan identitas jabatan pada dashboard.
- Siapkan helper `hasPermission` dan `hasOperationalRole`.

Bukti: `apps/web/src/store/authStore.ts`, `apps/web/src/components/layout/DashboardLayout.tsx`.

### 5. [Plan:2.5] Akun demo

- Admin demo diberikan role operasional `super_admin`.
- Petugas demo diberikan role `operator_desa`.
- Warga demo diberikan role `warga`.

Bukti: `apps/api/src/scripts/seed.ts`.

## Daftar Tugas

- [x] T001 [Plan:2.1] Jalankan migration 004 pada MySQL/SQLite.
- [x] T002 [Plan:2.2] Pastikan JWT memuat role operasional dan permission.
- [x] T003 [Plan:2.2] Pastikan backend menolak endpoint yang tidak memiliki permission.
- [x] T004 [Plan:2.3] Uji endpoint master role dan permission.
- [x] T005 [Plan:2.3] Uji endpoint update role operasional.
- [x] T006 [Plan:2.4] Uji login, `/auth/me`, dan tampilan role dashboard.
- [x] T007 [Plan:2.5] Jalankan seed demo dan verifikasi akun.
- [x] T008 [Plan:2.1,2.2,2.3] Jalankan build API dan web.

## Requirement Mapping

| REQ ID | Deskripsi | Plan Items | Implementation Evidence |
|---|---|---|---|
| REQ-RBAC-001 | Menyediakan role operasional sesuai jabatan desa | 2.1, 2.3, 2.5 | Migration 004, role seed, user controller |
| REQ-RBAC-002 | Mengizinkan satu akun memiliki role tambahan | 2.1, 2.2, 2.3 | `user_roles`, role repository, operational role endpoint |
| REQ-RBAC-003 | Validasi permission dilakukan di backend | 2.2, 2.3 | `requirePermission`, protected user routes |
| REQ-RBAC-004 | Super Admin dapat mengatur role dan permission | 2.3 | Master role/permission dan update operational roles |
| REQ-RBAC-005 | Dashboard menampilkan identitas jabatan | 2.4 | Dashboard layout dan auth store |
