import { Link, NavLink, Outlet } from 'react-router-dom'
import UnitSwitcher from './UnitSwitcher.jsx'

export default function Layout() {
  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <Link className="brand" to="/">
            <span className="brand-icon" aria-hidden="true">
              ☁
            </span>
            <span className="brand-text">Meteo DSW</span>
            <span className="brand-tagline">prognoza • 5 dni</span>
          </Link>

          <nav className="nav" aria-label="Nawigacja">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>
              Miasta
            </NavLink>
          </nav>

          <div className="header-spacer" />
          <UnitSwitcher />
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>

      <footer className="footer">
        Projekt zaliczeniowy – Programowanie Frontend (React)
      </footer>
    </div>
  )
}
