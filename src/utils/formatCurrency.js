const currencyFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 2,
})

function formatCurrency(value) {
  return currencyFormatter.format(value)
}

export default formatCurrency
