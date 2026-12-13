import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import AnimalForm from './AnimalForm.jsx'

describe('AnimalForm', () => {
  it('envía los datos del animal', async () => {
    const onSubmit = vi.fn()
    render(<AnimalForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText(/código de arete/i), 'A-99')
    await userEvent.selectOptions(screen.getByLabelText(/^sexo/i), 'male')
    await userEvent.click(screen.getByRole('button', { name: /guardar/i }))

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ ear_tag_code: 'A-99', gender: 'male' }),
    )
  })

  it('convierte el peso vacío en null', async () => {
    const onSubmit = vi.fn()
    render(<AnimalForm onSubmit={onSubmit} />)

    await userEvent.click(screen.getByRole('button', { name: /guardar/i }))

    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ current_weight_kg: null }))
  })

  it('muestra el error del backend', () => {
    render(<AnimalForm onSubmit={vi.fn()} error="El arete ya existe" />)

    expect(screen.getByRole('alert')).toHaveTextContent('El arete ya existe')
  })

  it('precarga los datos para editar', () => {
    render(<AnimalForm onSubmit={vi.fn()} initialValue={{ ear_tag_code: 'B-01', name_or_number: 'Manchas' }} />)

    expect(screen.getByLabelText(/código de arete/i)).toHaveValue('B-01')
    expect(screen.getByLabelText(/nombre o número/i)).toHaveValue('Manchas')
  })
})
