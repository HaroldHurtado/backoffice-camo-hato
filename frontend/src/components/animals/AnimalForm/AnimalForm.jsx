import { useState } from 'react'
import {
  GENDER_OPTIONS,
  HERD_CATEGORY_OPTIONS,
  STATUS_OPTIONS,
} from '../../../constants/animals.js'
import Alert from '../../ui/Alert/Alert.jsx'
import Button from '../../ui/Button/Button.jsx'
import FormField from '../../ui/FormField/FormField.jsx'
import SelectField from '../../ui/SelectField/SelectField.jsx'

const EMPTY_FORM = {
  ear_tag_code: '',
  gender: 'female',
  herd_category: 'calf',
  status: 'active',
  name_or_number: '',
  brand_code: '',
  birth_date: '',
  breed_or_cross: '',
  current_weight_kg: '',
}

function normalize(initialValue) {
  return Object.fromEntries(
    Object.entries(EMPTY_FORM).map(([key, fallback]) => [key, initialValue[key] ?? fallback]),
  )
}

export default function AnimalForm({
  initialValue = {},
  onSubmit,
  loading = false,
  error = '',
  submitLabel = 'Guardar',
}) {
  const [form, setForm] = useState(() => normalize(initialValue))

  function update(field) {
    return (event) => setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    onSubmit({
      ...form,
      birth_date: form.birth_date || null,
      current_weight_kg: form.current_weight_kg === '' ? null : form.current_weight_kg,
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {error && <Alert variant="danger">{error}</Alert>}

      <div className="row">
        <div className="col-md-6">
          <FormField
            id="animal-ear-tag"
            label="Código de arete"
            value={form.ear_tag_code}
            required
            onChange={update('ear_tag_code')}
          />
        </div>
        <div className="col-md-6">
          <FormField
            id="animal-name"
            label="Nombre o número"
            value={form.name_or_number}
            onChange={update('name_or_number')}
          />
        </div>
        <div className="col-md-6">
          <SelectField id="animal-gender" label="Sexo" value={form.gender} required onChange={update('gender')}>
            {GENDER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </SelectField>
        </div>
        <div className="col-md-6">
          <SelectField
            id="animal-category"
            label="Categoría de hato"
            value={form.herd_category}
            required
            onChange={update('herd_category')}
          >
            {HERD_CATEGORY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </SelectField>
        </div>
        <div className="col-md-6">
          <SelectField id="animal-status" label="Estado" value={form.status} onChange={update('status')}>
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </SelectField>
        </div>
        <div className="col-md-6">
          <FormField
            id="animal-birth-date"
            label="Fecha de nacimiento"
            type="date"
            value={form.birth_date}
            onChange={update('birth_date')}
          />
        </div>
        <div className="col-md-6">
          <FormField
            id="animal-breed"
            label="Raza o cruce"
            value={form.breed_or_cross}
            onChange={update('breed_or_cross')}
          />
        </div>
        <div className="col-md-6">
          <FormField
            id="animal-brand"
            label="Fierro o marca"
            value={form.brand_code}
            onChange={update('brand_code')}
          />
        </div>
        <div className="col-md-6">
          <FormField
            id="animal-weight"
            label="Peso actual (kg)"
            type="number"
            min="0"
            step="0.01"
            value={form.current_weight_kg}
            onChange={update('current_weight_kg')}
          />
        </div>
      </div>

      <div className="d-flex justify-content-end gap-2">
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
