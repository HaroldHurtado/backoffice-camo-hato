import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AnimalTable from '../../components/animals/AnimalTable/AnimalTable.jsx'
import Alert from '../../components/ui/Alert/Alert.jsx'
import Button from '../../components/ui/Button/Button.jsx'
import Card from '../../components/ui/Card/Card.jsx'
import FormField from '../../components/ui/FormField/FormField.jsx'
import SelectField from '../../components/ui/SelectField/SelectField.jsx'
import Spinner from '../../components/ui/Spinner/Spinner.jsx'
import { HERD_CATEGORY_OPTIONS, STATUS_OPTIONS } from '../../constants/animals.js'
import { listAnimals } from '../../services/animalsService.js'

const EMPTY_FILTERS = { ear_tag: '', herd_category: '', status: '' }

export default function AnimalsPage() {
  const navigate = useNavigate()
  const [animals, setAnimals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(EMPTY_FILTERS)
  const [filters, setFilters] = useState(EMPTY_FILTERS)

  useEffect(() => {
    let active = true

    listAnimals(filters)
      .then((body) => {
        if (!active) return
        setAnimals(body.data ?? [])
        setError('')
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
  }, [filters])

  function update(field) {
    return (event) => setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  function handleFilter(event) {
    event.preventDefault()
    setLoading(true)
    setFilters(form)
  }

  function clearFilters() {
    setForm(EMPTY_FILTERS)
    setLoading(true)
    setFilters(EMPTY_FILTERS)
  }

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex justify-content-between align-items-center gap-2">
        <div>
          <h1 className="h3 mb-1">Animales</h1>
          <p className="text-body-secondary mb-0">Hato de la finca: identificación, categoría y estado.</p>
        </div>
        <Button onClick={() => navigate('/animales/nuevo')}>Nuevo animal</Button>
      </div>

      <Card title="Filtros" subtitle="Busca por arete o filtra por categoría y estado">
        <form onSubmit={handleFilter} className="row g-3 align-items-end">
          <div className="col-md-4">
            <FormField
              id="filter-ear-tag"
              label="Arete"
              placeholder="Ej: A-01"
              value={form.ear_tag}
              onChange={update('ear_tag')}
            />
          </div>
          <div className="col-md-3">
            <SelectField
              id="filter-category"
              label="Categoría"
              value={form.herd_category}
              onChange={update('herd_category')}
            >
              <option value="">Todas</option>
              {HERD_CATEGORY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </SelectField>
          </div>
          <div className="col-md-3">
            <SelectField id="filter-status" label="Estado" value={form.status} onChange={update('status')}>
              <option value="">Todos</option>
              {STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </SelectField>
          </div>
          <div className="col-md-2 d-flex gap-2">
            <Button type="submit">Buscar</Button>
            <Button variant="outline" onClick={clearFilters}>
              Limpiar
            </Button>
          </div>
        </form>
      </Card>

      <Card title="Listado" subtitle={`${animals.length} animal(es)`}>
        {loading ? (
          <div className="d-flex align-items-center gap-2 text-body-secondary">
            <Spinner />
            Cargando animales...
          </div>
        ) : error ? (
          <Alert variant="danger">{error}</Alert>
        ) : (
          <AnimalTable animals={animals} />
        )}
      </Card>
    </div>
  )
}
