import { Link, Outlet } from 'react-router-dom'

export default function AppLayout() {
  return (
    <div className="app-shell">
      <header className="navbar navbar-expand bg-dark" data-bs-theme="dark">
        <div className="container-fluid">
          <Link className="navbar-brand fw-semibold" to="/">
            Backoffice CamoHato
          </Link>
          <span className="navbar-text small">Panel de administración</span>
        </div>
      </header>

      <main className="container py-4 app-main">
        <Outlet />
      </main>

      <footer className="app-footer text-center text-body-secondary small py-3">
        Backoffice CamoHato · {new Date().getFullYear()}
      </footer>
    </div>
  )
}
