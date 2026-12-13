export default function Select({ id, invalid = false, className = '', children, ...rest }) {
  const classes = ['form-select', invalid ? 'is-invalid' : '', className].filter(Boolean).join(' ')

  return (
    <select id={id} className={classes} {...rest}>
      {children}
    </select>
  )
}
