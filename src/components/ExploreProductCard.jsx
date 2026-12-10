import { Link } from 'react-router-dom'
import StockBadge from './StockBadge.jsx'
import formatCurrency from '../utils/formatCurrency.js'

function ExploreProductCard({ product }) {
  return (
    <li>
      <Link
        to={`/explore/${product.id}`}
        className="block h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-indigo-700">{product.category}</p>
            <h2 className="mt-1 break-words text-lg font-bold text-slate-950">{product.name}</h2>
          </div>
          <StockBadge product={product} />
        </div>
        {product.description && (
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">{product.description}</p>
        )}
        <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-slate-100 pt-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Harga satuan</p>
            <p className="mt-1 font-semibold text-slate-900">{formatCurrency(product.price)}</p>
          </div>
          <p className="text-sm font-semibold text-slate-700">
            Stok: {product.stock} <span className="font-normal text-slate-500">/ batas {product.minStock}</span>
          </p>
        </div>
      </Link>
    </li>
  )
}

export default ExploreProductCard
