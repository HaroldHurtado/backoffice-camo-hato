import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Dialog from './Dialog.jsx'

describe('Dialog', () => {
  it('no renderiza nada cuando está cerrado', () => {
    render(
      <Dialog open={false} title="Prueba">
        Contenido
      </Dialog>,
    )

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('se cierra con la tecla Escape', async () => {
    const onClose = vi.fn()
    render(
      <Dialog open title="Prueba" onClose={onClose}>
        Contenido
      </Dialog>,
    )

    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await userEvent.keyboard('{Escape}')

    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
