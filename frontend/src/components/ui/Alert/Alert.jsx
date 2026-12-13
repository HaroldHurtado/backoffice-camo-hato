const VARIANT_CLASSES = {
  success: 'alert-success',
  danger: 'alert-danger',
  warning: 'alert-warning',
  info: 'alert-info',
  secondary: 'alert-secondary',
}

export default function Alert({ variant = 'info', title, children, onClose }) {
  const classes = ['alert', VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.info]

  return (
    <div className={`${classes.join(' ')} d-flex align-items-start gap-2`} role="alert">
      <div className="flex-grow-1">
        {title && <div className="fw-semibold">{title}</div>}
        {children}
      </div>
      {onClose && <button type="button" className="btn-close" aria-label="Cerrar" onClick={onClose} />}
    </div>
  )
}
