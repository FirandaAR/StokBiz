import { Link, useParams } from 'react-router-dom'
import StockBadge from '../components/StockBadge.jsx'
import formatCurrency from '../utils/formatCurrency.js'

function ProductDetailPage({ products, onQuickStock }) {
  const { id } = useParams()
  const product = products.find((item) => item.id === id)

  if (!product) {
    return (
      <section className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">Katalog</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Produk tidak ditemukan</h1>
        <p className="mt-3 text-slate-600">Produk mungkin sudah dihapus atau alamatnya tidak valid.</p>
        <Link
          to="/explore"
          className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-indigo-600 px-5 font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Kembali ke Explore
        </Link>
      </section>
    )
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        to="/explore"
        className="inline-flex min-h-10 items-center rounded-lg font-semibold text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        ← Kembali ke Explore
      </Link>

      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-indigo-700">{product.category}</p>
            <h1 className="mt-2 break-words text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {product.name}
            </h1>
          </div>
          <StockBadge product={product} />
        </div>

        <p className="mt-5 leading-7 text-slate-600">
          {product.description || 'Belum ada deskripsi untuk produk ini.'}
        </p>

        <dl className="mt-8 grid gap-4 border-y border-slate-100 py-6 sm:grid-cols-3">
          <div>
            <dt className="text-sm font-medium text-slate-500">Harga satuan</dt>
            <dd className="mt-1 text-lg font-bold text-slate-950">{formatCurrency(product.price)}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-500">Stok tersedia</dt>
            <dd className="mt-1 text-lg font-bold text-slate-950">{product.stock} unit</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-500">Batas stok aman</dt>
            <dd className="mt-1 text-lg font-bold text-slate-950">{product.minStock} unit</dd>
          </div>
        </dl>

        <section aria-labelledby="quick-stock-heading" className="mt-7">
          <h2 id="quick-stock-heading" className="text-lg font-bold text-slate-950">Penyesuaian stok cepat</h2>
          <p className="mt-1 text-sm text-slate-600">Perubahan langsung tersimpan di browser ini.</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onQuickStock(product.id, -1)}
              disabled={product.stock === 0}
              aria-label={`Kurangi stok ${product.name} satu unit`}
              className="min-h-12 min-w-20 rounded-xl border border-slate-300 bg-white px-5 text-lg font-bold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              -1
            </button>
            <span className="min-w-28 text-center text-sm font-semibold text-slate-700">
              {product.stock} unit
            </span>
            <button
              type="button"
              onClick={() => onQuickStock(product.id, 1)}
              aria-label={`Tambah stok ${product.name} satu unit`}
              className="min-h-12 min-w-20 rounded-xl bg-indigo-600 px-5 text-lg font-bold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              +1
            </button>
          </div>
        </section>
      </article>
    </div>
  )
}

export default ProductDetailPage
