# Fastprint Product Management - Laravel 12

Aplikasi ini merupakan sistem manajemen produk berbasis **Laravel 12** yang terintegrasi dengan **Fastprint API**.  
Aplikasi menggunakan **Inertia.js + React (TypeScript) + Shadcn UI** sebagai frontend dan **MySQL** sebagai database.

Data produk diambil dari Fastprint API menggunakan **Artisan Command** dan disimpan ke database lokal.

---

## Teknologi yang Digunakan

- Laravel 12
- PHP >= 8.2
- MySQL
- Inertia.js
- React + TypeScript
- Tailwind CSS
- Shadcn UI
- Vite

---

## Persyaratan Sistem

Pastikan environment sudah terpasang:

- PHP 8.2 atau lebih baru
- Composer
- Node.js >= 18
- NPM
- MySQL Server

---

## Instalasi Project

1. Clone repository
```bash
git clone <repository-url>
cd <nama-project>
```

2. Install dependency backend
```bash
composer install
```

3. Install dependency frontend
```bash
npm install
```

4. Copy file environment
```bash
cp .env.example .env
```

5. Generate application key
```bash
php artisan key:generate
```

---

## Konfigurasi Environment (.env)

### Konfigurasi Database (MySQL)

Sesuaikan dengan server masing-masing:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=fastprint
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password
```

Username dan password database **wajib disesuaikan** dengan server yang digunakan.

---

### Konfigurasi Fastprint API

Isi kredensial Fastprint API pada file `.env`:

```env
FASTPRINT_USERNAME=your_fastprint_username
FASTPRINT_PASSWORD=your_fastprint_password
FASTPRINT_API_URL=https://recruitment.fastprint.co.id/tes/api_tes_programmer
```

Kredensial Fastprint **tidak ditulis langsung di source code** dan hanya disimpan di `.env`.

---

## Migrasi Database

Sebelum menjalankan aplikasi, **wajib menjalankan migration terlebih dahulu**:

```bash
php artisan migrate
```

Pastikan seluruh tabel berhasil dibuat tanpa error.

---

## Fetch Data Produk dari Fastprint API

Setelah migration selesai, jalankan perintah berikut untuk mengambil data produk:

```bash
php artisan fetch:fastprint-product
```

Perintah ini akan:
- Mengambil data produk dari Fastprint API
- Menyimpan kategori ke tabel kategori (jika belum ada)
- Menyimpan status ke tabel status (jika belum ada)
- Menyimpan data produk ke tabel produk

---

## Menjalankan Aplikasi

### Menjalankan Backend Laravel
```bash
php artisan serve
```

### Menjalankan Frontend (Vite)
```bash
npm run dev
```

Aplikasi dapat diakses melalui browser:
```
http://127.0.0.1:8000
```

---

## Fitur Aplikasi

- Menampilkan daftar produk
- Tambah produk menggunakan popup dialog (Shadcn UI)
- Edit produk menggunakan popup dialog
- Hapus produk dengan konfirmasi
- Table produk menggunakan komponen Shadcn UI
- Validasi data menggunakan Laravel Validation
- Integrasi Fastprint API melalui Artisan Command

---

## Alur Penggunaan Aplikasi

1. Konfigurasi database dan Fastprint API di file `.env`
2. Jalankan migration database
3. Jalankan fetch data Fastprint API
4. Jalankan backend dan frontend
5. Akses aplikasi melalui browser

---

## Catatan Penting

- File `.env` tidak boleh di-commit ke repository
- Migration harus dijalankan sebelum fetch API
- Fetch API hanya dijalankan melalui Artisan Command
- Pastikan `npm run dev` berjalan agar frontend tampil
- Gunakan MySQL sebagai database utama

---

## Lisensi

Project ini dibuat untuk kebutuhan pengujian dan pembelajaran.
