import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { useAuth } from '../../../hooks/useAuth.js'
import RequireAuth from './RequireAuth.jsx'

vi.mock('../../../hooks/useAuth.js', () => ({ useAuth: vi.fn() }))

function renderRoutes() {
  return render(
    <MemoryRouter initialEntries={['/privado']}>
      <Routes>
        <Route path="/" element={<div>Login</div>} />
        <Route element={<RequireAuth />}>
          <Route path="/privado" element={<div>Contenido privado</div>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}

describe('RequireAuth', () => {
  it('redirige al login si no hay sesión', () => {
    useAuth.mockReturnValue({ user: null, loading: false })

    renderRoutes()

    expect(screen.getByText('Login')).toBeInTheDocument()
  })

  it('muestra el contenido si hay sesión', () => {
    useAuth.mockReturnValue({ user: { id: 1, email: 'harold@example.com' }, loading: false })

    renderRoutes()

    expect(screen.getByText('Contenido privado')).toBeInTheDocument()
  })

  it('no muestra la ruta mientras se consulta la sesión', () => {
    useAuth.mockReturnValue({ user: null, loading: true })

    renderRoutes()

    expect(screen.queryByText('Login')).not.toBeInTheDocument()
    expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument()
  })
})
