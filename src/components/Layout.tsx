import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

const navItems = [
  { to: '/about', label: 'About' },
  { to: '/works', label: 'Works' },
  { to: '/diary', label: 'Diary' },
]

function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-6">
      <header className="flex items-center justify-between py-6">
        <Link to="/" className="font-bold tracking-tight">
          nakakonakako
        </Link>
        <nav className="flex gap-5 text-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive
                  ? 'font-semibold text-stone-900'
                  : 'text-stone-500 hover:text-stone-900'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="flex-1 py-10">
        <Outlet />
      </main>

      <footer className="py-10 text-xs text-stone-400">
        © {new Date().getFullYear()} nakakonakako
      </footer>
    </div>
  )
}

export default Layout
