import { useState } from 'react'
import { EVENT_TYPE_OPTIONS } from '../../../constants/animals.js'
import { todayISO } from '../../../utils/dates.js'
import Alert from '../../ui/Alert/Alert.jsx'
import Button from '../../ui/Button/Button.jsx'
import FormField from '../../ui/FormField/FormField.jsx'
import SelectField from '../../ui/SelectField/SelectField.jsx'

const EMPTY_FORM = {
  event_date: todayISO(),
  event_type: 'vaccination',
  product_name: '',
  dosage: '',
  withdrawal_days: 0,
  next_due_date: '',
}

function normalize(initialValue) {
  return Object.fromEntries(
    Object.entries(EMPTY_FORM).map(([key, fallback]) => [key, initialValue[key] ?? fallback]),
  )
}

export default function HealthRecordForm({
  initialValue = {},
  onSubmit,
  loading = false,
  error = '',
  submitLabel = 'Guardar evento',
}) {
  const [form, setForm] = useState(() => normalize(initialValue))

  function update(field) {
    return (event) => setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    onSubmit({
      ...form,
      withdrawal_days: form.withdrawal_days === '' ? 0 : form.withdrawal_days,
      next_due_date: form.next_due_date || null,
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {error && <Alert variant="danger">{error}</Alert>}

      <div className="row">
        <div className="col-md-6">
          <FormField
            id="health-event-date"
            label="Fecha del evento"
            type="date"
            max={todayISO()}
            value={form.event_date}
            required
            onChange={update('event_date')}
          />
        </div>
        <div className="col-md-6">
          <SelectField
            id="health-event-type"
            label="Tipo de evento"
            value={form.event_type}
            required
            onChange={update('event_type')}
          >
            {EVENT_TYPE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </SelectField>
        </div>
        <div className="col-md-6">
          <FormField
            id="health-product"
            label="Producto"
            value={form.product_name}
            required
            onChange={update('product_name')}
          />
        </div>
        <div className="col-md-6">
          <FormField
            id="health-dosage"
            label="Dosis y vía"
            placeholder="Ej: 2 ml intramuscular"
            value={form.dosage}
            required
            onChange={update('dosage')}
          />
        </div>
        <div className="col-md-6">
          <FormField
            id="health-withdrawal"
            label="Días de retiro"
            type="number"
            min="0"
            hint="Días antes de poder vender o consumir leche/carne."
            value={form.withdrawal_days}
            onChange={update('withdrawal_days')}
          />
        </div>
        <div className="col-md-6">
          <FormField
            id="health-next-due"
            label="Próxima dosis"
            type="date"
            value={form.next_due_date}
            onChange={update('next_due_date')}
          />
        </div>
      </div>

      <div className="d-flex justify-content-end">
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
