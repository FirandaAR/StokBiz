import StockBadge from './StockBadge.jsx'
import formatCurrency from '../utils/formatCurrency.js'

function ProductCard({ product, onEdit, onDelete }) {
  return (
    <li className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-indigo-700">{product.category}</p>
          <h3 className="mt-1 wrap-break-words text-lg font-bold text-slate-950">{product.name}</h3>
          <div className="mt-2">
            <StockBadge product={product} />
          </div>
          {product.description && (
            <p className="mt-2 text-sm leading-6 text-slate-600">{product.description}</p>
          )}
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={onEdit}
            className="min-h-10 rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="min-h-10 rounded-xl border border-rose-200 px-4 text-sm font-semibold text-rose-700 transition hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
          >
            Hapus
          </button>
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 sm:max-w-sm">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Harga satuan</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {formatCurrency(product.price)}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Stok / batas aman</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {product.stock} / {product.minStock}
          </dd>
        </div>
      </dl>
    </li>
  )
}

export default ProductCard
