const initialProducts = [
  {
    id: 'prd-1',
    name: 'Kopi Susu Gula Aren',
    category: 'Minuman',
    price: 18000,
    stock: 12,
    minStock: 5,
    description: 'Minuman botol dingin siap jual.',
  },
  {
    id: 'prd-2',
    name: 'Keripik Pisang',
    category: 'Makanan',
    price: 15000,
    stock: 4,
    minStock: 5,
    description: 'Camilan pisang dengan rasa manis gurih.',
  },
  {
    id: 'prd-3',
    name: 'Teh Melati',
    category: 'Minuman',
    price: 7000,
    stock: 24,
    minStock: 8,
    description: 'Teh melati kemasan untuk persediaan harian.',
  },
  {
    id: 'prd-4',
    name: 'Kantong Belanja',
    category: 'Perlengkapan',
    price: 500,
    stock: 40,
    minStock: 10,
    description: 'Kantong belanja untuk kebutuhan toko.',
  },
  {
    id: 'prd-5',
    name: 'Biskuit Cokelat',
    category: 'Makanan',
    price: 12000,
    stock: 9,
    minStock: 5,
    description: 'Biskuit cokelat dalam kemasan.',
  },
]

export function isProductList(value) {
  if (!Array.isArray(value)) {
    return false
  }

  const ids = new Set()
  return value.every((product) => {
    if (
      product === null ||
      typeof product !== 'object' ||
      typeof product.id !== 'string' ||
      product.id.length === 0 ||
      ids.has(product.id) ||
      typeof product.name !== 'string' ||
      typeof product.category !== 'string' ||
      typeof product.description !== 'string' ||
      !Number.isFinite(product.price) ||
      product.price < 0 ||
      !Number.isInteger(product.stock) ||
      product.stock < 0 ||
      !Number.isInteger(product.minStock) ||
      product.minStock < 0
    ) {
      return false
    }

    ids.add(product.id)
    return true
  })
}

export default initialProducts
