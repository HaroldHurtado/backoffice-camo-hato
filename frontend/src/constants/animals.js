// Opciones de los enums del dominio (los valores son los labels que expone la API).
export const GENDER_OPTIONS = [
  { value: 'male', label: 'Macho' },
  { value: 'female', label: 'Hembra' },
]

export const STATUS_OPTIONS = [
  { value: 'active', label: 'Activo' },
  { value: 'sold', label: 'Vendido' },
  { value: 'deceased', label: 'Fallecido' },
  { value: 'archived', label: 'Archivado' },
]

export const HERD_CATEGORY_OPTIONS = [
  { value: 'calf', label: 'Ternero/a' },
  { value: 'heifer', label: 'Novilla' },
  { value: 'steer', label: 'Novillo' },
  { value: 'cow', label: 'Vaca' },
  { value: 'milking_cow', label: 'Vaca en ordeño' },
  { value: 'bull', label: 'Toro' },
]

export const EVENT_TYPE_OPTIONS = [
  { value: 'vaccination', label: 'Vacunación' },
  { value: 'deworming', label: 'Desparasitación' },
  { value: 'medical_treatment', label: 'Tratamiento médico' },
  { value: 'checkup', label: 'Chequeo' },
]

export const CONCEPTION_TYPE_OPTIONS = [
  { value: 'natural', label: 'Monta natural' },
  { value: 'artificial_insemination', label: 'Inseminación artificial' },
  { value: 'embryo_transfer', label: 'Transferencia de embriones' },
]

export const STATUS_BADGE_VARIANTS = {
  active: 'success',
  sold: 'secondary',
  deceased: 'danger',
  archived: 'warning',
}

export function labelFor(options, value) {
  if (!value) return '—'
  return options.find((option) => option.value === value)?.label ?? value
}
