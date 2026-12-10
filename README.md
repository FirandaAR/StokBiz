# StokBiz — Inventaris Produk

StokBiz adalah aplikasi inventaris sederhana untuk pemilik bisnis kecil dan admin toko. Aplikasi membantu mencatat produk, menemukan stok yang menipis, dan melihat nilai persediaan.

## Fitur

- Dashboard dengan jumlah produk, total unit stok, nilai persediaan, dan grafik stok per kategori.
- Explore dengan pencarian nama/kategori/deskripsi, filter kategori, dan halaman detail.
- Penyesuaian stok cepat `+1` / `-1`. Stok tidak dapat turun di bawah nol.
- Lencana stok menipis jika `stock < minStock`.
- CRUD produk dengan form terkontrol dan validasi.
- Data inventaris tersimpan di `localStorage` browser.
- About memuat panduan kategori melalui `fetch()` dari JSON lokal.
- Layout responsif, navigasi aktif, dan halaman Not Found.

## Teknologi

React, JavaScript/JSX, Vite, Tailwind CSS, React Router DOM, dan Chart.js. Tidak ada backend atau database eksternal.

## Menjalankan secara lokal

Gunakan versi Node.js yang didukung oleh versi Vite dalam `package.json`.

```bash
npm install
npm run dev
```

Perintah pemeriksaan:

```bash
npm run lint
npm run build
npm run preview
```

## Rute aplikasi

| Rute | Isi |
|---|---|
| `/` | Ringkasan inventaris dan grafik |
| `/explore` | Pencarian, filter kategori, dan daftar produk |
| `/explore/:id` | Detail produk dan penyesuaian stok |
| `/manage` | Tambah, edit, dan hapus produk |
| `/about` | Panduan kategori dan informasi penyimpanan |
| `*` | Halaman Not Found |

## Data dan penyimpanan

Model produk:

```js
{
  id: 'prd-1',
  name: 'Kopi Susu Gula Aren',
  category: 'Minuman',
  price: 18000,
  stock: 12,
  minStock: 5,
  description: 'Minuman botol dingin siap jual.'
}
```

Data contoh berada di `src/data/products.js`. Hook `src/hooks/useLocalStorage.js` menyimpan inventaris dengan key `stokbiz_products_v1`. Data hanya tersedia pada browser dan perangkat tempat data dimasukkan; data tidak tersinkron ke perangkat lain.

Panduan yang diambil oleh About tersedia di `public/api/categories-guide.json`.

## Pemeriksaan manual

### Alur normal

1. Buka `/manage`, tambahkan produk dengan harga dan stok valid.
2. Edit produk dari daftar. Form edit akan terlihat dan terisi setelah tombol Edit dipilih.
3. Refresh halaman, lalu pastikan perubahan tetap ada.
4. Buka `/explore`, cari produk dan kombinasikan pencarian dengan filter kategori.
5. Buka detail produk. Uji `+1` dan `-1`, lalu pastikan Dashboard dan daftar menampilkan stok terbaru.
6. Di `/`, cocokkan tiga statistik dan grafik dengan data produk.
7. Di `/about`, pastikan panduan kategori berhasil dimuat.

### Kasus gagal

- Kirim form tanpa nama/kategori, dengan harga negatif, atau stok pecahan/negatif. Pesan validasi harus terlihat dan data tidak boleh tersimpan.
- Cari teks yang tidak cocok; Explore menampilkan pesan produk tidak ditemukan.
- Buka `/explore/id-yang-tidak-ada`; halaman detail menampilkan pesan produk tidak ditemukan.
- Kurangi stok produk yang sudah nol; tombol `-1` harus nonaktif.
- Blokir `api/categories-guide.json` melalui DevTools Network, lalu muat ulang `/about`; status error harus ditampilkan.
- Throttle koneksi melalui DevTools Network untuk melihat status loading pada About.
- Uji layout pada lebar desktop dan ponsel; navigasi, form, kartu, dan grafik harus tetap dapat digunakan tanpa scroll horizontal.

## GitHub dan deploy demo ke Vercel

Repository GitHub belum terhubung. Buat repository **Public** kosong di GitHub, lalu unggah source project ini. Kode awal hanya berisi data contoh fiktif; data inventaris dari browser tidak disimpan ke file proyek. Jangan unggah kredensial atau data bisnis pribadi.

Setelah source tersedia di GitHub:

1. Impor repository ke Vercel.
2. Gunakan build command `npm run build` dan output directory `dist`.
3. Deploy, lalu uji `/`, `/explore`, `/explore/prd-1`, `/manage`, dan `/about` dengan membuka URL secara langsung.

`vercel.json` mengarahkan route aplikasi kembali ke `index.html`, sehingga React Router dapat menangani navigasi langsung. `public/_redirects` disediakan jika nanti demo dipindahkan ke Netlify.

## Slide deck dan rekaman demo

- Slide deck mandiri: `docs/stokbiz-slide-deck.html`. Buka di browser; gunakan tombol navigasi atau tombol panah kiri/kanan.
- Untuk merekam di Jam.dev: buka demo dengan data contoh, mulai rekaman tab browser, tunjukkan Dashboard → Explore/filter → detail/penyesuaian stok → Manage/edit, lalu periksa rekaman dan pastikan tidak ada data pribadi sebelum membagikannya.
