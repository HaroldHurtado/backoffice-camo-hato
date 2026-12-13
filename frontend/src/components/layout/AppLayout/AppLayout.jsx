import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../../hooks/useAuth.js'
import Button from '../../ui/Button/Button.jsx'

const currentYear = new Date().getFullYear()

export default function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/', { replace: true })
  }

  return (
    <div className="app-shell">
      <header className="navbar navbar-expand bg-dark" data-bs-theme="dark">
        <div className="container-fluid">
          <Link className="navbar-brand fw-semibold" to="/inicio">
            Backoffice CamoHato
          </Link>

          {user && (
            <div className="d-flex align-items-center gap-3">
              <span className="navbar-text small">{user.email}</span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Cerrar sesión
              </Button>
            </div>
          )}
        </div>
      </header>

      <main className="container py-4 app-main">
        <Outlet />
      </main>

      <footer className="app-footer text-center text-body-secondary small py-3">
        Backoffice CamoHato · {currentYear}
      </footer>
    </div>
  )
}
