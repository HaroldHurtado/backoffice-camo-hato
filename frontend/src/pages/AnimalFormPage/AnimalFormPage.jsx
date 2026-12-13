import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import AnimalForm from '../../components/animals/AnimalForm/AnimalForm.jsx'
import Card from '../../components/ui/Card/Card.jsx'
import Spinner from '../../components/ui/Spinner/Spinner.jsx'
import { createAnimal, getAnimal, updateAnimal } from '../../services/animalsService.js'

export default function AnimalFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  const [animal, setAnimal] = useState(null)
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isEdit) return undefined

    let active = true

    getAnimal(id)
      .then((body) => {
        if (active) setAnimal(body.data)
      })
      .catch((err) => {
        if (active) setError(err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [id, isEdit])

  async function handleSubmit(values) {
    setSaving(true)
    setError('')

    try {
      const body = isEdit ? await updateAnimal(id, values) : await createAnimal(values)
      navigate(`/animales/${body.data.id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <Card
          title={isEdit ? 'Editar animal' : 'Nuevo animal'}
          subtitle="Los campos marcados con * son obligatorios"
        >
          {loading ? (
            <div className="d-flex align-items-center gap-2 text-body-secondary">
              <Spinner />
              Cargando animal...
            </div>
          ) : (
            <AnimalForm
              initialValue={animal ?? {}}
              onSubmit={handleSubmit}
              loading={saving}
              error={error}
              submitLabel={isEdit ? 'Guardar cambios' : 'Crear animal'}
            />
          )}

          <div className="mt-3">
            <Link to={isEdit ? `/animales/${id}` : '/animales'} className="small">
              Volver
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
