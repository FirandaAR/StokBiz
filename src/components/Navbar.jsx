import { Link, NavLink } from 'react-router-dom'

const navigationItems = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/explore', label: 'Explore' },
  { to: '/manage', label: 'Kelola' },
  { to: '/about', label: 'Tentang' },
]

function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <Link to="/" className="flex w-fit items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600">
          <span className="grid size-10 place-items-center rounded-xl bg-indigo-600 text-lg font-black text-white">
            S
          </span>
          <span>
            <span className="block text-lg font-bold leading-tight tracking-tight text-slate-950">StokBiz</span>
            <span className="block text-xs font-medium text-slate-500">Inventaris lebih teratur</span>
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="-mx-1 overflow-x-auto px-1">
          <ul className="flex w-max items-center gap-1">
            {navigationItems.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `inline-flex min-h-10 items-center rounded-xl px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
