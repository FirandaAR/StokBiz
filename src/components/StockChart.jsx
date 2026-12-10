import { useEffect, useMemo, useRef } from 'react'
import { ArcElement, Chart, DoughnutController, Legend, Tooltip } from 'chart.js'

Chart.register(ArcElement, DoughnutController, Legend, Tooltip)

const chartColors = ['#4f46e5', '#0ea5e9', '#14b8a6', '#f59e0b', '#f43f5e', '#8b5cf6']

function StockChart({ products }) {
  const canvasRef = useRef(null)
  const chartEntries = useMemo(() => {
    const stockByCategory = new Map()

    products.forEach((product) => {
      stockByCategory.set(
        product.category,
        (stockByCategory.get(product.category) ?? 0) + product.stock,
      )
    })

    return [...stockByCategory.entries()]
      .filter(([, stock]) => stock > 0)
      .sort(([firstCategory], [secondCategory]) => firstCategory.localeCompare(secondCategory, 'id'))
  }, [products])
  const totalStock = chartEntries.reduce((total, [, stock]) => total + stock, 0)

  useEffect(() => {
    if (!canvasRef.current || chartEntries.length === 0) {
      return undefined
    }

    const chart = new Chart(canvasRef.current, {
      type: 'doughnut',
      data: {
        labels: chartEntries.map(([category]) => category),
        datasets: [
          {
            label: 'Unit stok',
            data: chartEntries.map(([, stock]) => stock),
            backgroundColor: chartEntries.map((_, index) => chartColors[index % chartColors.length]),
            borderColor: '#ffffff',
            borderWidth: 3,
            hoverOffset: 8,
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { padding: 20, usePointStyle: true, pointStyle: 'circle' },
          },
          tooltip: {
            callbacks: {
              label(context) {
                return `${context.label}: ${context.raw} unit`
              },
            },
          },
        },
      },
    })

    return () => chart.destroy()
  }, [chartEntries])

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <div>
        <h2 className="text-xl font-bold text-slate-950">Distribusi stok per kategori</h2>
        <p className="mt-1 text-sm text-slate-600">Perbandingan jumlah unit yang tersedia.</p>
      </div>
      {totalStock > 0 ? (
        <div className="relative mt-5 h-72 sm:h-80">
          <canvas
            ref={canvasRef}
            role="img"
            aria-label="Grafik distribusi jumlah stok per kategori"
          >
            Grafik distribusi stok per kategori.
          </canvas>
        </div>
      ) : (
        <p className="mt-5 rounded-2xl bg-slate-50 p-6 text-center text-sm text-slate-600">
          Belum ada unit stok untuk ditampilkan pada grafik.
        </p>
      )}
    </section>
  )
}

export default StockChart
