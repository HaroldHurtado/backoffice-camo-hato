import { useState } from 'react'
import { CONCEPTION_TYPE_OPTIONS } from '../../../constants/animals.js'
import Alert from '../../ui/Alert/Alert.jsx'
import Button from '../../ui/Button/Button.jsx'
import SelectField from '../../ui/SelectField/SelectField.jsx'

function parentLabel(animal) {
  return animal.name_or_number
    ? `${animal.ear_tag_code} · ${animal.name_or_number}`
    : animal.ear_tag_code
}

export default function GenealogyForm({
  animal,
  parents,
  initialValue = {},
  onSubmit,
  loading = false,
  error = '',
  submitLabel = 'Guardar genealogía',
}) {
  const [sireId, setSireId] = useState(initialValue.sire_id ?? '')
  const [damId, setDamId] = useState(initialValue.dam_id ?? '')
  const [conceptionType, setConceptionType] = useState(initialValue.conception_type ?? '')

  const sires = parents.filter((parent) => parent.gender === 'male' && parent.id !== animal.id)
  const dams = parents.filter((parent) => parent.gender === 'female' && parent.id !== animal.id)

  function handleSubmit(event) {
    event.preventDefault()

    onSubmit({
      sire_id: sireId || null,
      dam_id: damId || null,
      conception_type: conceptionType || null,
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {error && <Alert variant="danger">{error}</Alert>}

      <SelectField id="genealogy-sire" label="Padre" value={sireId} onChange={(event) => setSireId(event.target.value)}>
        <option value="">Sin registrar</option>
        {sires.map((parent) => (
          <option key={parent.id} value={parent.id}>
            {parentLabel(parent)}
          </option>
        ))}
      </SelectField>

      <SelectField id="genealogy-dam" label="Madre" value={damId} onChange={(event) => setDamId(event.target.value)}>
        <option value="">Sin registrar</option>
        {dams.map((parent) => (
          <option key={parent.id} value={parent.id}>
            {parentLabel(parent)}
          </option>
        ))}
      </SelectField>

      <SelectField
        id="genealogy-conception"
        label="Método de concepción"
        value={conceptionType}
        hint="Opcional."
        onChange={(event) => setConceptionType(event.target.value)}
      >
        <option value="">Sin registrar</option>
        {CONCEPTION_TYPE_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </SelectField>

      <div className="d-flex justify-content-end">
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
