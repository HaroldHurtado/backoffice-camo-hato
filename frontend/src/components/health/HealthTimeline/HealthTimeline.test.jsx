import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import HealthTimeline from './HealthTimeline.jsx'

const activeRecord = {
  id: 1,
  event_date: '2026-12-01',
  event_type: 'vaccination',
  product_name: 'Vacuna X',
  dosage: '2 ml',
  withdrawal_days: 10,
  withdrawal_active: true,
  withdrawal_end_date: '2026-12-20',
  next_due_date: null,
}

const oldRecord = {
  ...activeRecord,
  id: 2,
  product_name: 'Antiparasitario',
  withdrawal_days: 0,
  withdrawal_active: false,
  withdrawal_end_date: null,
}

describe('HealthTimeline', () => {
  it('muestra la alerta cuando el período de retiro está activo', () => {
    render(<HealthTimeline records={[activeRecord]} onEdit={vi.fn()} onDelete={vi.fn()} />)

    expect(screen.getByText(/retiro activo hasta/i)).toBeInTheDocument()
  })

  it('no muestra alerta de retiro para registros antiguos', () => {
    render(<HealthTimeline records={[oldRecord]} onEdit={vi.fn()} onDelete={vi.fn()} />)

    expect(screen.queryByText(/retiro activo hasta/i)).not.toBeInTheDocument()
  })

  it('llama a onDelete con el registro elegido', async () => {
    const onDelete = vi.fn()
    render(<HealthTimeline records={[activeRecord]} onEdit={vi.fn()} onDelete={onDelete} />)

    await userEvent.click(screen.getByRole('button', { name: /eliminar/i }))

    expect(onDelete).toHaveBeenCalledWith(activeRecord)
  })

  it('informa cuando no hay registros', () => {
    render(<HealthTimeline records={[]} onEdit={vi.fn()} onDelete={vi.fn()} />)

    expect(screen.getByText(/sin eventos sanitarios/i)).toBeInTheDocument()
  })
})
