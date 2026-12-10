function StockBadge({ product }) {
  if (product.stock >= product.minStock) {
    return null
  }

  return (
    <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
      Stok menipis
    </span>
  )
}

export default StockBadge
