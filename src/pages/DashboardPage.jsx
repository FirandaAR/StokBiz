import { Link } from 'react-router-dom'
import StatCard from '../components/StatCard.jsx'
import StockChart from '../components/StockChart.jsx'
import formatCurrency from '../utils/formatCurrency.js'

function DashboardPage({ products }) {
  const totalStock = products.reduce((total, product) => total + product.stock, 0)
  const inventoryValue = products.reduce(
    (total, product) => total + product.price * product.stock,
    0,
  )
  const lowStockCount = products.filter((product) => product.stock < product.minStock).length

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">Ringkasan</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Dashboard StokBiz
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Pantau jumlah produk, kondisi stok, dan nilai persediaan Anda.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/explore"
            className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-5 font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Lihat produk
          </Link>
          <Link
            to="/manage"
            className="inline-flex min-h-11 items-center rounded-xl bg-indigo-600 px-5 font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Kelola produk
          </Link>
        </div>
      </header>

      <section aria-label="Statistik persediaan" className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Jumlah produk"
          value={products.length}
          note="Jenis produk yang tercatat."
        />
        <StatCard
          label="Total unit stok"
          value={totalStock.toLocaleString('id-ID')}
          note={`${lowStockCount} produk di bawah batas stok aman.`}
        />
        <StatCard
          label="Nilai persediaan"
          value={formatCurrency(inventoryValue)}
          note="Harga satuan dikalikan jumlah stok."
        />
      </section>

      <StockChart products={products} />
    </div>
  )
}

export default DashboardPage
