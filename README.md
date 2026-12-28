# CatatKita — Personal Notes App

CatatKita adalah aplikasi web untuk membuat dan mengelola catatan pribadi. Aplikasi ini dibangun menggunakan React dan menyediakan halaman catatan aktif, arsip, detail catatan, serta fitur pencarian berdasarkan judul.

Data catatan disimpan secara lokal di browser menggunakan `localStorage`, sehingga perubahan tetap tersedia saat halaman dimuat ulang pada browser yang sama.

## Fitur

- **Daftar catatan:** menampilkan catatan aktif pada halaman utama.
- **Tambah catatan:** membuat catatan baru dengan judul dan isi.
- **Detail catatan:** membuka isi catatan melalui halaman detail.
- **Arsip catatan:** memindahkan catatan aktif ke arsip dan mengembalikannya.
- **Hapus catatan:** menghapus catatan dengan konfirmasi.
- **Pencarian:** mencari catatan berdasarkan judul.
- **URL pencarian:** menyimpan kata kunci pencarian pada query parameter `keyword`.
- **Empty state:** menampilkan pesan ketika daftar catatan kosong atau tidak ada hasil pencarian.
- **Halaman 404:** menangani alamat halaman yang tidak ditemukan.
- **Penyimpanan lokal:** mempertahankan data catatan menggunakan `localStorage`.
- **Tampilan responsif:** menyesuaikan layout untuk layar desktop dan perangkat mobile.

## Teknologi

- React 18
- JavaScript (ES6+)
- React DOM
- React Router DOM
- PropTypes
- Vite
- CSS
- Browser `localStorage`

## Persyaratan

Pastikan perangkat telah memasang:
- Node.js
- npm

## Cara Menjalankan Proyek

1. Clone repository:

   ```bash
   git clone <URL_REPOSITORY>
   ```

2. Masuk ke direktori proyek:

   ```bash
   cd <NAMA_FOLDER_PROYEK>
   ```

3. Instal seluruh dependency:

   ```bash
   npm install
   ```

4. Jalankan development server:

   ```bash
   npm run dev
   ```

5. Buka alamat localhost yang ditampilkan pada terminal (umumnya `http://localhost:5173`).

## Build untuk Produksi

Untuk membuat versi production:

```bash
npm run build
```

Untuk menjalankan dan memeriksa hasil build secara lokal:

```bash
npm run preview
```

## Struktur Proyek

```text
CatatKita/
├── public/
│   ├── _redirects
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── NoteCard.jsx
│   │   └── NoteList.jsx
│   ├── pages/
│   │   ├── DetailPage.jsx
│   │   ├── NewNotePage.jsx
│   │   ├── NotesPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── styles/
│   │   └── style.css
│   ├── utils/
│   │   ├── index.js
│   │   └── local-data.js
│   ├── App.jsx
│   └── index.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Penyimpanan Data

Catatan disimpan pada browser menggunakan `localStorage` dengan key `catatan-pribadi-dicoding-v1`. Data awal berisi beberapa contoh catatan dari project starter Dicoding. Catatan baru, perubahan status arsip, dan penghapusan akan disimpan ke penyimpanan lokal.

Karena menggunakan `localStorage`, data tidak tersinkronisasi secara otomatis antarperangkat atau antarbrowser. Menghapus data situs/browser juga dapat menghapus catatan yang tersimpan.

## Catatan Deployment

Aplikasi menggunakan `BrowserRouter`. Jika di-deploy ke layanan hosting statis, atur URL fallback agar permintaan ke route aplikasi diarahkan ke `index.html`. File `public/_redirects` disediakan untuk konfigurasi fallback pada Netlify.
