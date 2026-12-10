import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ExploreProductCard from '../components/ExploreProductCard.jsx'

function ExplorePage({ products }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))].sort((a, b) => a.localeCompare(b, 'id')),
    [products],
  )
  const normalizedQuery = query.trim().toLocaleLowerCase('id')
  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category
    const searchableText = `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase('id')
    return matchesCategory && searchableText.includes(normalizedQuery)
  })

  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">Katalog</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Explore produk</h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">
          Cari produk berdasarkan nama, kategori, atau deskripsi, lalu buka detail untuk menyesuaikan stok.
        </p>
      </header>

      <section aria-label="Pencarian dan filter produk" className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-[minmax(0,1fr)_16rem] sm:p-6">
        <div>
          <label htmlFor="product-search" className="text-sm font-semibold text-slate-700">
            Cari produk
          </label>
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Contoh: kopi atau makanan"
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 px-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>
        <div>
          <label htmlFor="category-filter" className="text-sm font-semibold text-slate-700">
            Filter kategori
          </label>
          <select
            id="category-filter"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            <option value="all">Semua kategori</option>
            {categories.map((categoryName) => (
              <option key={categoryName} value={categoryName}>
                {categoryName}
              </option>
            ))}
          </select>
        </div>
        <p className="text-sm text-slate-600 sm:col-span-2" aria-live="polite">
          {filteredProducts.length} dari {products.length} produk
        </p>
      </section>

      {filteredProducts.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <ExploreProductCard key={product.id} product={product} />
          ))}
        </ul>
      ) : products.length === 0 ? (
        <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <h2 className="text-lg font-bold text-slate-950">Belum ada produk</h2>
          <p className="mt-2 text-slate-600">Tambahkan produk terlebih dahulu agar katalog dapat ditampilkan.</p>
          <Link
            to="/manage"
            className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-indigo-600 px-5 font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Tambah produk
          </Link>
        </section>
      ) : (
        <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <h2 className="text-lg font-bold text-slate-950">Produk tidak ditemukan</h2>
          <p className="mt-2 text-slate-600">Coba ubah kata pencarian atau pilih kategori lain.</p>
        </section>
      )}
    </div>
  )
}

export default ExplorePage
