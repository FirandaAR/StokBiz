import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import initialProducts, { isProductList } from './data/products.js'
import useLocalStorage from './hooks/useLocalStorage.js'
import AboutPage from './pages/AboutPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ExplorePage from './pages/ExplorePage.jsx'
import ManagePage from './pages/ManagePage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'

const PRODUCTS_STORAGE_KEY = 'stokbiz_products_v1'

function NotFound() {
  return (
    <section className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Halaman tidak ditemukan</h1>
      <p className="mt-3 text-slate-600">Alamat yang Anda buka tidak tersedia.</p>
      <Link
        to="/"
        className="mt-6 inline-flex rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        Kembali ke Dashboard
      </Link>
    </section>
  )
}

function App() {
  const [products, setProducts, storageError] = useLocalStorage(
    PRODUCTS_STORAGE_KEY,
    initialProducts,
    isProductList,
  )

  function handleAddProduct(productValues) {
    setProducts((currentProducts) => [
      ...currentProducts,
      { id: `prd-${crypto.randomUUID()}`, ...productValues },
    ])
  }

  function handleUpdateProduct(id, productValues) {
    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === id ? { ...product, ...productValues } : product,
      ),
    )
  }

  function handleDeleteProduct(id) {
    setProducts((currentProducts) => currentProducts.filter((product) => product.id !== id))
  }

  function handleQuickStock(id, adjustment) {
    if (adjustment !== 1 && adjustment !== -1) {
      return
    }

    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === id
          ? { ...product, stock: Math.max(0, product.stock + adjustment) }
          : product,
      ),
    )
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          {storageError && (
            <p role="alert" className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
              {storageError}
            </p>
          )}
          <Routes>
            <Route path="/" element={<DashboardPage products={products} />} />
            <Route path="/explore" element={<ExplorePage products={products} />} />
            <Route
              path="/explore/:id"
              element={<ProductDetailPage products={products} onQuickStock={handleQuickStock} />}
            />
            <Route
              path="/manage"
              element={
                <ManagePage
                  products={products}
                  onAddProduct={handleAddProduct}
                  onUpdateProduct={handleUpdateProduct}
                  onDeleteProduct={handleDeleteProduct}
                />
              }
            />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
