import { useCallback, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import GenealogySection from '../../components/animals/GenealogySection/GenealogySection.jsx'
import HealthSection from '../../components/health/HealthSection/HealthSection.jsx'
import Alert from '../../components/ui/Alert/Alert.jsx'
import Badge from '../../components/ui/Badge/Badge.jsx'
import Button from '../../components/ui/Button/Button.jsx'
import Card from '../../components/ui/Card/Card.jsx'
import ConfirmDialog from '../../components/ui/ConfirmDialog/ConfirmDialog.jsx'
import Spinner from '../../components/ui/Spinner/Spinner.jsx'
import {
  GENDER_OPTIONS,
  HERD_CATEGORY_OPTIONS,
  STATUS_BADGE_VARIANTS,
  STATUS_OPTIONS,
  labelFor,
} from '../../constants/animals.js'
import { archiveAnimal, getAnimal } from '../../services/animalsService.js'
import { formatDate } from '../../utils/dates.js'

function Field({ label, children }) {
  return (
    <>
      <dt className="col-sm-3">{label}</dt>
      <dd className="col-sm-3">{children || '—'}</dd>
    </>
  )
}

export default function AnimalDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [animal, setAnimal] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [archiveOpen, setArchiveOpen] = useState(false)
  const [archiving, setArchiving] = useState(false)

  const loadAnimal = useCallback(async () => {

    try {
      const body = await getAnimal(id)
      setAnimal(body.data)
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    loadAnimal()
  }, [loadAnimal])

  async function handleArchive() {
    setArchiving(true)

    try {
      await archiveAnimal(id)
      setArchiveOpen(false)
      await loadAnimal()
    } finally {
      setArchiving(false)
    }
  }

  if (loading) {
    return (
      <div className="d-flex align-items-center gap-2 text-body-secondary">
        <Spinner />
        Cargando ficha...
      </div>
    )
  }

  if (error) return <Alert variant="danger">{error}</Alert>
  if (!animal) return null

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex justify-content-between align-items-center gap-2">
        <div>
          <h1 className="h3 mb-1">Animal {animal.ear_tag_code}</h1>
          <p className="text-body-secondary mb-0">{animal.name_or_number || 'Sin nombre'}</p>
        </div>
        <div className="d-flex gap-2">
          <Button variant="outline" onClick={() => navigate('/animales')}>
            Volver
          </Button>
          <Button variant="outline" onClick={() => navigate(`/animales/${animal.id}/editar`)}>
            Editar
          </Button>
          {animal.status === 'active' && (
            <Button variant="danger" onClick={() => setArchiveOpen(true)}>
              Archivar
            </Button>
          )}
        </div>
      </div>

      <Card
        title="Ficha técnica"
        actions={
          <Badge variant={STATUS_BADGE_VARIANTS[animal.status] ?? 'secondary'}>
            {labelFor(STATUS_OPTIONS, animal.status)}
          </Badge>
        }
      >
        <dl className="row mb-0">
          <Field label="Sexo">{labelFor(GENDER_OPTIONS, animal.gender)}</Field>
          <Field label="Categoría">{labelFor(HERD_CATEGORY_OPTIONS, animal.herd_category)}</Field>
          <Field label="Fecha de nacimiento">{formatDate(animal.birth_date)}</Field>
          <Field label="Raza/cruce">{animal.breed_or_cross}</Field>
          <Field label="Peso actual">{animal.current_weight_kg ? `${animal.current_weight_kg} kg` : null}</Field>
          <Field label="Fierro/marca">{animal.brand_code}</Field>
        </dl>
      </Card>

      <GenealogySection animal={animal} onChanged={loadAnimal} />

      <HealthSection animal={animal} onChanged={loadAnimal} />

      <ConfirmDialog
        open={archiveOpen}
        title="Archivar animal"
        message="¿Archivar este animal? Se conserva todo su historial y sus crías mantienen la referencia genealógica."
        confirmLabel="Archivar"
        variant="danger"
        loading={archiving}
        onConfirm={handleArchive}
        onCancel={() => setArchiveOpen(false)}
      />
    </div>
  )
}
