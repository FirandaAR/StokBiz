import { useState } from 'react'

function createFormValues(product) {
  return {
    name: product?.name ?? '',
    category: product?.category ?? '',
    price: product ? String(product.price) : '',
    stock: product ? String(product.stock) : '',
    minStock: product ? String(product.minStock) : '5',
    description: product?.description ?? '',
  }
}

function ProductForm({ initialProduct, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => createFormValues(initialProduct))
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    const price = Number(form.price)
    const stock = Number(form.stock)
    const minStock = Number(form.minStock)

    if (!form.name.trim()) {
      nextErrors.name = 'Nama produk wajib diisi.'
    }
    if (!form.category.trim()) {
      nextErrors.category = 'Kategori wajib diisi.'
    }
    if (form.price.trim() === '' || !Number.isFinite(price) || price < 0) {
      nextErrors.price = 'Harga harus berupa angka nol atau lebih.'
    }
    if (form.stock.trim() === '' || !Number.isInteger(stock) || stock < 0) {
      nextErrors.stock = 'Stok harus berupa bilangan bulat nol atau lebih.'
    }
    if (form.minStock.trim() === '' || !Number.isInteger(minStock) || minStock < 0) {
      nextErrors.minStock = 'Batas stok aman harus berupa bilangan bulat nol atau lebih.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }

    onSubmit({
      name: form.name.trim(),
      category: form.category.trim(),
      price,
      stock,
      minStock,
      description: form.description.trim(),
    })

    if (!initialProduct) {
      setForm(createFormValues())
    }
  }

  function fieldClass(hasError) {
    return `mt-1 min-h-11 w-full rounded-xl border bg-white px-3 text-slate-900 outline-none transition focus:ring-2 ${
      hasError
        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
        : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-100'
    }`
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="product-name" className="text-sm font-semibold text-slate-700">
            Nama produk
          </label>
          <input
            id="product-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'product-name-error' : undefined}
            className={fieldClass(errors.name)}
          />
          {errors.name && <p id="product-name-error" className="mt-1 text-sm text-rose-700">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="product-category" className="text-sm font-semibold text-slate-700">
            Kategori
          </label>
          <input
            id="product-category"
            name="category"
            value={form.category}
            onChange={handleChange}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? 'product-category-error' : undefined}
            className={fieldClass(errors.category)}
          />
          {errors.category && <p id="product-category-error" className="mt-1 text-sm text-rose-700">{errors.category}</p>}
        </div>

        <div>
          <label htmlFor="product-price" className="text-sm font-semibold text-slate-700">
            Harga satuan (Rp)
          </label>
          <input
            id="product-price"
            name="price"
            type="number"
            min="0"
            step="any"
            value={form.price}
            onChange={handleChange}
            aria-invalid={Boolean(errors.price)}
            aria-describedby={errors.price ? 'product-price-error' : undefined}
            className={fieldClass(errors.price)}
          />
          {errors.price && <p id="product-price-error" className="mt-1 text-sm text-rose-700">{errors.price}</p>}
        </div>

        <div>
          <label htmlFor="product-stock" className="text-sm font-semibold text-slate-700">
            Stok tersedia
          </label>
          <input
            id="product-stock"
            name="stock"
            type="number"
            min="0"
            step="1"
            value={form.stock}
            onChange={handleChange}
            aria-invalid={Boolean(errors.stock)}
            aria-describedby={errors.stock ? 'product-stock-error' : undefined}
            className={fieldClass(errors.stock)}
          />
          {errors.stock && <p id="product-stock-error" className="mt-1 text-sm text-rose-700">{errors.stock}</p>}
        </div>

        <div>
          <label htmlFor="product-min-stock" className="text-sm font-semibold text-slate-700">
            Batas stok aman
          </label>
          <input
            id="product-min-stock"
            name="minStock"
            type="number"
            min="0"
            step="1"
            value={form.minStock}
            onChange={handleChange}
            aria-invalid={Boolean(errors.minStock)}
            aria-describedby={errors.minStock ? 'product-min-stock-error' : undefined}
            className={fieldClass(errors.minStock)}
          />
          {errors.minStock && <p id="product-min-stock-error" className="mt-1 text-sm text-rose-700">{errors.minStock}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="product-description" className="text-sm font-semibold text-slate-700">
          Deskripsi (opsional)
        </label>
        <textarea
          id="product-description"
          name="description"
          rows="3"
          value={form.description}
          onChange={handleChange}
          className={`${fieldClass(false)} py-2`}
        />
      </div>

      <div className="flex flex-wrap gap-3 pt-1">
        <button
          type="submit"
          className="min-h-11 rounded-xl bg-indigo-600 px-5 font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          {initialProduct ? 'Simpan perubahan' : 'Tambah produk'}
        </button>
        {initialProduct && (
          <button
            type="button"
            onClick={onCancel}
            className="min-h-11 rounded-xl border border-slate-300 px-5 font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Batal
          </button>
        )}
      </div>
    </form>
  )
}

export default ProductForm
