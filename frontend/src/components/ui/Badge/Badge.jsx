const VARIANT_CLASSES = {
  primary: 'text-bg-primary',
  secondary: 'text-bg-secondary',
  success: 'text-bg-success',
  warning: 'text-bg-warning',
  danger: 'text-bg-danger',
  info: 'text-bg-info',
}

export default function Badge({ variant = 'secondary', className = '', children }) {
  const classes = [
    'badge',
    VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.secondary,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <span className={classes}>{children}</span>
}
