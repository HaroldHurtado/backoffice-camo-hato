export default function Input({ id, type = 'text', invalid = false, className = '', ...rest }) {
  const classes = ['form-control', invalid ? 'is-invalid' : '', className].filter(Boolean).join(' ')

  return <input id={id} type={type} className={classes} {...rest} />
}
