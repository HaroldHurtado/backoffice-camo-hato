import Label from '../Label/Label.jsx'
import Select from '../Select/Select.jsx'

export default function SelectField({ id, label, error, hint, required = false, children, ...selectProps }) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className="mb-3">
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <Select id={id} invalid={Boolean(error)} required={required} aria-describedby={describedBy} {...selectProps}>
        {children}
      </Select>
      {hint && !error && (
        <div id={hintId} className="form-text">
          {hint}
        </div>
      )}
      {error && (
        <div id={errorId} className="invalid-feedback d-block">
          {error}
        </div>
      )}
    </div>
  )
}
