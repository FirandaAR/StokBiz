# DESIGN — StokBiz (Product Inventory)

## Masalah dan pengguna
- Masalah yang ingin saya selesaikan: Pencatatan stok produk bisnis sering berantakan, sulit melacak barang yang hampir habis, dan tidak terlihat total nilai stok secara cepat.
- Pengguna utama: Pemilik bisnis kecil atau admin gudang/toko.
- Aksi utama pengguna: Melihat ringkasan stok, mencari/memfilter produk, membuka detail produk, serta menambah, mengedit, dan menghapus data produk.

## Fitur
- Fitur wajib yang akan saya buat:
  - Dashboard ringkasan (3 kartu statistik dan 1 grafik)
  - Halaman Explore (daftar produk, pencarian, filter kategori, dan halaman detail `/explore/:id`)
  - Halaman Manage (CRUD produk lokal, controlled form, dan validasi input)
  - Halaman About, navigasi aktif, dan halaman Not Found (`*`)
  - Penyimpanan data lokal dengan `localStorage` melalui custom hook dan satu `fetch()` baca-saja dengan status loading, hasil, dan error
- Fitur unik pilihan saya: Tombol penyesuaian stok cepat (`+1` / `-1`) dengan lencana peringatan otomatis saat stok di bawah batas aman (`stok < 5`).
- Tambahan jika semua fitur wajib sudah lolos uji: Ekspor ringkasan data produk ke format CSV atau filter khusus barang stok menipis.

## Halaman dan alur pengguna
| Route | Isi halaman | Aksi utama |
|---|---|---|
| / | 3 kartu statistik stok dan 1 grafik distribusi stok/kategori | Melihat ringkasan dan pindah ke Explore atau Manage |
| /explore | Daftar produk, kolom pencarian, dan filter kategori | Mencari produk, memfilter kategori, dan klik item untuk lihat detail |
| /explore/:id | Detail lengkap satu produk | Melihat info produk, ubah stok cepat, atau kembali ke daftar |
| /manage | Form tambah/edit produk dan daftar kelola CRUD | Menambah produk baru, mengedit data, atau menghapus produk |
| /about | Informasi aplikasi dan aturan pengelolaan stok | Membaca panduan singkat aplikasi |
| * | Halaman tidak ditemukan (Not Found) | Kembali ke halaman utama |

Alur utama: Buka `/explore` → cari/filter produk → klik produk untuk buka `/explore/:id` → ke `/manage` untuk tambah/edit produk → refresh halaman dan pastikan perubahan tersimpan.

## Sketsa tampilan
- Desktop: Navbar di bagian atas dengan indikator rute aktif; konten utama di tengah dengan tata letak grid/tabel yang nyaman dilihat di layar lebar.
- Mobile: Navbar responsif/ringkas di atas; kartu statistik, filter, form, dan daftar produk tersusun vertikal ke bawah agar mudah ditekan di layar kecil.
- Gaya: Tema bersih dan terang dengan warna utama biru/indigo, tipografi sans-serif yang jelas, serta warna peringatan (amber/merah) untuk stok menipis.
- Kondisi UI:
  - Daftar kosong: Tampilkan pesan bahwa produk belum ada beserta tombol pintas ke `/manage`.
  - Input invalid: Tampilkan pesan error di bawah field form (misalnya nama kosong, harga/stok negatif) dan cegah penyimpanan.
  - API loading/error: Tampilkan indikator "Memuat..." saat `fetch()` berjalan, dan pesan error yang jelas jika gagal/tidak ditemukan.

## Model data
- Nama entitas utama: `Product`
- Field dan tipe data:
  - `id`: string atau number (unik)
  - `name`: string (nama produk)
  - `category`: string (kategori produk, misal: `Minuman`, `Makanan`, `Perlengkapan`)
  - `price`: number (harga satuan)
  - `stock`: number (jumlah stok tersedia)
  - `minStock`: number (batas stok aman, default `5`)
  - `description`: string (deskripsi singkat produk)
- Contoh satu item:
  `{ "id": "prd-1", "name": "Kopi Susu Gula Aren", "category": "Minuman", "price": 18000, "stock": 12, "minStock": 5, "description": "Minuman botol dingin siap jual" }`
- Sumber data awal: Data awal fiktif di `src/data/products.js` (saat pertama kali dibuka dan `localStorage` masih kosong).
- Key localStorage: `stokbiz_products_v1`
- API baca-saja dan lokasi tampilannya: Mengambil data referensi tambahan via `fetch()` (misalnya data kategori/standar atau file JSON lokal di `public/api/categories-guide.json` agar tetap aman tanpa bergantung pada jaringan eksternal), ditampilkan di halaman `/about` atau panel info pendukung dengan status `loading`, `data`, dan `error`.

## Komponen dan aliran data
| Komponen | Tanggung jawab | Props / callback |
|---|---|---|
| `Navbar` | Menampilkan menu navigasi dan menandai rute aktif | `currentPath` atau bawaan `NavLink` |
| `StatCard` | Menampilkan satu kartu ringkasan angka statistik | `label`, `value`, `note` |
| `StockChart` | Menampilkan grafik dari data produk menggunakan Chart.js | `products` |
| `ProductCard` | Menampilkan ringkasan satu produk pada daftar Explore/Manage | `product`, `onQuickStock`, `onDelete` |
| `ProductForm` | Form controlled untuk tambah/edit produk beserta validasi | `initialProduct`, `onSubmit`, `onCancel` |
- Pemilik state daftar: `App.jsx` (atau komponen layout utama yang membungkus rute) melalui custom hook `useLocalStorage`.
- Setelah form disimpan: `ProductForm` memanggil callback `onSubmit` ke parent/halaman kelola, lalu state produk di parent diperbarui dan otomatis tersimpan ke `localStorage`.
- Hook yang dipakai: `useLocalStorage` (untuk persistensi data produk) dan `useState` / `useEffect` (untuk state lokal dan `fetch()` baca-saja).
- Angka ringkasan dan grafik dihitung dari: State daftar `products` yang aktif saat ini.

## Kriteria selesai
- [ ] Pengguna dapat menambah, melihat, mengedit, dan menghapus item.
- [ ] Perubahan tetap ada setelah refresh.
- [ ] Search, filter, detail, statistik, dan fitur unik berfungsi.
- [ ] Loading/error API, input invalid, dan rute tidak valid bisa didemokan.
- [ ] Tampilan ponsel dan desktop sudah diuji.