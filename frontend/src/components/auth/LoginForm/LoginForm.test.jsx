import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import LoginForm from './LoginForm.jsx'

describe('LoginForm', () => {
  it('envía el email y la contraseña', async () => {
    const onSubmit = vi.fn()
    render(<LoginForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText(/correo electrónico/i), 'harold@example.com')
    await userEvent.type(screen.getByLabelText(/contraseña/i), 'secreta123')
    await userEvent.click(screen.getByRole('button', { name: /iniciar sesión/i }))

    expect(onSubmit).toHaveBeenCalledWith({ email: 'harold@example.com', password: 'secreta123' })
  })

  it('muestra el error de autenticación', () => {
    render(<LoginForm onSubmit={vi.fn()} error="Email o contraseña inválidos" />)

    expect(screen.getByRole('alert')).toHaveTextContent('Email o contraseña inválidos')
  })

  it('deshabilita el botón mientras carga', () => {
    render(<LoginForm onSubmit={vi.fn()} loading />)

    expect(screen.getByRole('button', { name: /iniciar sesión/i })).toBeDisabled()
  })
})
