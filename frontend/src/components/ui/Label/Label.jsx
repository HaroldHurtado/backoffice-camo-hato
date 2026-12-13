export default function Label({ htmlFor, children, required = false, className = '', ...rest }) {
  return (
    <label htmlFor={htmlFor} className={`form-label ${className}`.trim()} {...rest}>
      {children}
      {required && (
        <span className="text-danger" aria-hidden="true">
          {' '}
          *
        </span>
      )}
    </label>
  )
}
