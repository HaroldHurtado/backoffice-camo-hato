import Input from '../Input/Input.jsx'
import Label from '../Label/Label.jsx'

export default function FormField({ id, label, error, hint, required = false, ...inputProps }) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className="mb-3">
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <Input
        id={id}
        invalid={Boolean(error)}
        required={required}
        aria-describedby={describedBy}
        {...inputProps}
      />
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
