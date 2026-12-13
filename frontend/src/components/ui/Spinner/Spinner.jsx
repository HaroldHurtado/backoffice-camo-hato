export default function Spinner({ className = '', label = 'Cargando' }) {
  return (
    <span
      className={`spinner-border spinner-border-sm ${className}`.trim()}
      role="status"
      aria-label={label}
    />
  )
}
