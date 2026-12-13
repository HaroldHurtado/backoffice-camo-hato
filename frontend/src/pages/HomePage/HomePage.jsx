import { useState } from 'react'
import Alert from '../../components/ui/Alert/Alert.jsx'
import Badge from '../../components/ui/Badge/Badge.jsx'
import Button from '../../components/ui/Button/Button.jsx'
import Card from '../../components/ui/Card/Card.jsx'
import ConfirmDialog from '../../components/ui/ConfirmDialog/ConfirmDialog.jsx'
import FormField from '../../components/ui/FormField/FormField.jsx'
import Spinner from '../../components/ui/Spinner/Spinner.jsx'
import { useHealthStatus } from '../../hooks/useHealthStatus.js'

function statusBadge({ loading, error, data }) {
  if (loading) return { variant: 'secondary', label: 'Consultando...' }
  if (error) return { variant: 'danger', label: 'Sin conexión' }
  if (data) return { variant: 'success', label: 'API en línea' }
  return { variant: 'secondary', label: 'Desconocido' }
}

export default function HomePage() {
  const health = useHealthStatus()
  const [name, setName] = useState('')
  const [formError, setFormError] = useState('')
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [savedName, setSavedName] = useState('')

  const badge = statusBadge(health)

  function handleSubmit(event) {
    event.preventDefault()

    if (!name.trim()) {
      setFormError('El nombre es obligatorio.')
      return
    }

    setFormError('')
    setConfirmOpen(true)
  }

  function handleConfirm() {
    setSavedName(name.trim())
    setConfirmOpen(false)
    setName('')
  }

  return (
    <div className="d-flex flex-column gap-4">
      <div>
        <h1 className="h3 mb-1">Inicio</h1>
        <p className="text-body-secondary mb-0">
          Plantilla base de Rails + React para construir el backoffice.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <Card
            title="Estado de la API"
            subtitle="GET /api/v1/health"
            actions={<Badge variant={badge.variant}>{badge.label}</Badge>}
            footer={
              <div className="d-flex justify-content-end">
                <Button variant="outline" size="sm" onClick={health.reload} loading={health.loading}>
                  Volver a consultar
                </Button>
              </div>
            }
          >
            {health.loading && (
              <div className="d-flex align-items-center gap-2 text-body-secondary">
                <Spinner />
                Consultando el backend...
              </div>
            )}

            {health.error && (
              <Alert variant="danger" title="No se pudo contactar el backend">
                {health.error}
              </Alert>
            )}

            {health.data && (
              <dl className="row mb-0">
                <dt className="col-sm-4">Aplicación</dt>
                <dd className="col-sm-8">{health.data.app}</dd>
                <dt className="col-sm-4">Entorno</dt>
                <dd className="col-sm-8">{health.data.environment}</dd>
                <dt className="col-sm-4">Hora del servidor</dt>
                <dd className="col-sm-8 mb-0">{health.data.time}</dd>
              </dl>
            )}
          </Card>
        </div>

        <div className="col-lg-6">
          <Card title="Componentes reutilizables" subtitle="Formulario de ejemplo con diálogo">
            {savedName && (
              <Alert variant="success" onClose={() => setSavedName('')}>
                Guardado: {savedName}
              </Alert>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <FormField
                id="demo-name"
                label="Nombre"
                hint="Escribe un nombre y confirma en el diálogo."
                value={name}
                error={formError}
                required
                onChange={(event) => {
                  setName(event.target.value)
                  if (formError) setFormError('')
                }}
              />
              <Button type="submit">Continuar</Button>
            </form>
          </Card>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Confirmar nombre"
        message={`¿Guardar «${name.trim()}»?`}
        confirmLabel="Guardar"
        onConfirm={handleConfirm}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  )
}
