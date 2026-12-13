export default function Card({ title, subtitle, actions, children, footer, className = '' }) {
  return (
    <section className={`card shadow-sm ${className}`.trim()}>
      {(title || actions) && (
        <div className="card-header bg-white d-flex justify-content-between align-items-center gap-2">
          <div>
            {title && <h2 className="h5 mb-0">{title}</h2>}
            {subtitle && <div className="text-body-secondary small">{subtitle}</div>}
          </div>
          {actions}
        </div>
      )}
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer bg-white">{footer}</div>}
    </section>
  )
}
