# SIPEDES - Website Desa (Flask + SQLite)

## Struktur proyek gabungan

Semua source kini berada langsung di satu folder repository. Folder duplikat `sipedes/` di dalam repository sudah digabungkan dan dihapus. Aplikasi Flask lama tetap tersedia, berdampingan dengan frontend React dan API Express; keduanya masih merupakan cara menjalankan aplikasi yang berbeda dan belum memiliki tampilan yang sama.

### Menjalankan web React + API Express di Windows

Siapkan database demo sekali (gunakan nama database baru agar database lama tidak tertimpa):

```powershell
cd apps\api
npm install
$env:DB_CLIENT = "sqlite"
$env:DB_STORAGE = "G:\Downloads\Compressed\sipedes-main\storage\sipedes-demo.sqlite"
npm run db:migrate
npm run db:seed
```

Jalankan API di terminal pertama:

```powershell
cd G:\Downloads\Compressed\sipedes-main\apps\api
$env:DB_CLIENT = "sqlite"
$env:DB_STORAGE = "G:\Downloads\Compressed\sipedes-main\storage\sipedes-demo.sqlite"
npm run dev
```

Jalankan frontend di terminal kedua:

```powershell
cd G:\Downloads\Compressed\sipedes-main\apps\web
npm install
npm run dev
```

Buka `http://localhost:5173`. API berjalan di `http://localhost:4000`. Untuk mempertahankan database yang sudah ada, arahkan `DB_STORAGE` ke file database tersebut dan jalankan migration setelah membuat backup; jangan jalankan `db:seed` pada database berisi data yang ingin dipertahankan.

Untuk mereset password akun admin demo tanpa mengubah file kode, jalankan di PowerShell:

```powershell
cd G:\Downloads\Compressed\sipedes-main\apps\api
$env:DB_CLIENT = "sqlite"
$env:DB_STORAGE = "G:\Downloads\Compressed\sipedes-main\storage\sipedes-demo.sqlite"
$securePassword = Read-Host "Password admin baru" -AsSecureString
$env:ADMIN_PASSWORD = [System.Net.NetworkCredential]::new("", $securePassword).Password
npm run admin:reset-password
Remove-Item Env:ADMIN_PASSWORD
```

Password harus minimal 8 karakter dan mengandung huruf serta angka. Password dimasukkan hanya di komputer lokal, tidak disimpan di kode atau GitHub.

### Menjalankan aplikasi Flask lama

Aplikasi Flask tetap dapat dijalankan dari folder utama, terpisah dari web React:

```powershell
cd G:\Downloads\Compressed\sipedes-main
py -m pip install -r requirements.txt
py app.py
```

Buka `http://127.0.0.1:5000`.

## Menjalankan di Windows / VS Code
1. Ekstrak ZIP dan buka folder SIPEDES di VS Code.
2. Buka Terminal > New Terminal.
3. Jalankan `py -m pip install -r requirements.txt`
4. Jalankan `py app.py`
5. Buka `http://127.0.0.1:5000`

Login admin demo: username `admin`, password `AdminDesa!2026` (WAJIB ganti saat login pertama). Untuk instalasi baru, sebaiknya set environment variable `ADMIN_PASSWORD` dan `SECRET_KEY` sebelum pertama menjalankan aplikasi.

Di panel admin: tambah KK dahulu, kemudian buat akun warga. Username warga ditentukan admin. Password awal otomatis DDMMYYYY: 10 Januari 2006 = 10012006. Setelah login pertama warga wajib mengganti password.

## Catatan penting
- Ini prototipe fungsional lokal, BUKAN sistem siap produksi untuk data kependudukan asli.
- Sebelum online: wajib HTTPS, CSRF protection, pembatasan percobaan login, audit log, backup terenkripsi, pengelolaan hak akses yang lebih rinci, kebijakan privasi, dan pemeriksaan keamanan.
- Surat baru berupa pengajuan dan status; belum menghasilkan PDF surat bertanda tangan elektronik. Penandatanganan resmi tetap dilakukan pihak berwenang.
- Peta menggunakan tautan Google Maps; unduhan CSV berisi tautan peta, bukan berkas geospasial/batas desa resmi. Set `DESA_MAP_URL` untuk mengganti lokasi.
- Foto hero dan kartu menggunakan URL Unsplash dan memerlukan internet; ganti dengan foto desa sendiri untuk situs resmi.
- Nomor WA jasa masukkan format 628xxxxxxxxx. Jangan unggah data pribadi warga tanpa dasar hukum dan persetujuan/otorisasi yang sesuai.
- SQLite dipakai langsung, jadi tidak perlu XAMPP/MySQL.
tes
