import { useEffect, useRef, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import ProductForm from '../components/ProductForm.jsx'

function ManagePage({ products, onAddProduct, onUpdateProduct, onDeleteProduct }) {
  const [editingId, setEditingId] = useState(null)
  const formSectionRef = useRef(null)
  const editingProduct = products.find((product) => product.id === editingId) ?? null

  useEffect(() => {
    if (editingId) {
      formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [editingId])

  function handleSubmit(productValues) {
    if (editingProduct) {
      onUpdateProduct(editingProduct.id, productValues)
      setEditingId(null)
      return
    }

    onAddProduct(productValues)
  }

  function handleDelete(product) {
    onDeleteProduct(product.id)
    if (editingId === product.id) {
      setEditingId(null)
    }
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">Pengelolaan</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Kelola produk</h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">
          Tambah atau perbarui catatan produk. Perubahan disimpan di browser ini.
        </p>
      </header>

      <section
        ref={formSectionRef}
        className="scroll-mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
      >
        <h2 className="text-xl font-bold text-slate-950">
          {editingProduct ? `Edit ${editingProduct.name}` : 'Tambah produk baru'}
        </h2>
        <p className="mt-1 mb-6 text-sm text-slate-600">
          Harga dan stok harus bernilai nol atau lebih; stok dan batas aman berupa bilangan bulat.
        </p>
        <ProductForm
          key={editingProduct?.id ?? 'new'}
          initialProduct={editingProduct}
          onSubmit={handleSubmit}
          onCancel={() => setEditingId(null)}
        />
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-950">Daftar produk</h2>
            <p className="mt-1 text-sm text-slate-600">{products.length} produk tersimpan</p>
          </div>
        </div>
        {products.length > 0 ? (
          <ul className="space-y-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={() => setEditingId(product.id)}
                onDelete={() => handleDelete(product)}
              />
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <h3 className="font-semibold text-slate-900">Belum ada produk</h3>
            <p className="mt-1 text-sm text-slate-600">Isi formulir di atas untuk menambahkan produk pertama.</p>
          </div>
        )}
      </section>
    </div>
  )
}

export default ManagePage
