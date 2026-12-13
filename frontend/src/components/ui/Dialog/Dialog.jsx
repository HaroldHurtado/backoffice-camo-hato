import { useEffect, useId } from 'react'
import './Dialog.css'

export default function Dialog({
  open,
  title,
  onClose,
  children,
  footer,
  size = 'md',
  closeOnBackdrop = true,
}) {
  const titleId = useId()

  useEffect(() => {
    if (!open) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose?.()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.classList.add('dialog-open')

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('dialog-open')
    }
  }, [open, onClose])

  if (!open) return null

  function handleBackdropMouseDown(event) {
    if (closeOnBackdrop && event.target === event.currentTarget) onClose?.()
  }

  const panelClasses = ['dialog-panel', 'card', 'shadow', size === 'lg' ? 'dialog-panel-lg' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <div className="dialog-backdrop" onMouseDown={handleBackdropMouseDown}>
      <div className={panelClasses} role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="card-header bg-white d-flex justify-content-between align-items-center gap-2">
          <h2 id={titleId} className="h5 mb-0">
            {title}
          </h2>
          <button type="button" className="btn-close" aria-label="Cerrar" onClick={onClose} />
        </div>
        <div className="card-body">{children}</div>
        {footer && (
          <div className="card-footer bg-white d-flex justify-content-end gap-2">{footer}</div>
        )}
      </div>
    </div>
  )
}
