import { useEffect, useState } from 'react'

function isCategoryGuide(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof value.title === 'string' &&
    typeof value.intro === 'string' &&
    Array.isArray(value.categories) &&
    value.categories.every(
      (category) =>
        category !== null &&
        typeof category === 'object' &&
        typeof category.name === 'string' &&
        typeof category.guidance === 'string',
    )
  )
}

function AboutPage() {
  const [guideState, setGuideState] = useState({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()

    async function loadGuide() {
      try {
        const response = await fetch('/api/categories-guide.json', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Permintaan panduan gagal (HTTP ${response.status}).`)
        }

        const guide = await response.json()
        if (!isCategoryGuide(guide)) {
          throw new Error('Format data panduan kategori tidak valid.')
        }

        setGuideState({ status: 'success', data: guide })
      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        const message =
          error instanceof Error ? error.message : 'Terjadi kesalahan yang tidak diketahui.'
        setGuideState({ status: 'error', message })
      }
    }

    loadGuide()
    return () => controller.abort()
  }, [])

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <header>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">Tentang</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Tentang StokBiz
        </h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">
          StokBiz membantu pemilik usaha dan admin toko mencatat produk, memantau persediaan, dan
          melihat nilai stok dengan cepat.
        </p>
      </header>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold text-slate-950">Panduan kategori produk</h2>
        {guideState.status === 'loading' && (
          <p role="status" className="mt-4 rounded-2xl bg-slate-50 p-4 text-slate-600">
            Memuat panduan kategori...
          </p>
        )}
        {guideState.status === 'error' && (
          <p role="alert" className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-800">
            Panduan tidak dapat dimuat: {guideState.message}
          </p>
        )}
        {guideState.status === 'success' && (
          <div className="mt-4">
            <p className="leading-7 text-slate-600">{guideState.data.intro}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {guideState.data.categories.map((category) => (
                <li key={category.name} className="rounded-2xl bg-slate-50 p-4">
                  <h3 className="font-bold text-slate-900">{category.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{category.guidance}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="rounded-3xl border border-indigo-100 bg-indigo-50 p-5 sm:p-8">
        <h2 className="text-xl font-bold text-slate-950">Penyimpanan dan batas stok</h2>
        <p className="mt-3 leading-7 text-slate-700">
          Data produk tersimpan di localStorage pada browser yang digunakan. Setiap produk memiliki
          batas stok aman; lencana peringatan muncul ketika jumlah stok lebih rendah daripada batas
          tersebut.
        </p>
      </section>
    </div>
  )
}

export default AboutPage
