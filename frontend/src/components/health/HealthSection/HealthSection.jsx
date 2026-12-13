import { useCallback, useEffect, useState } from 'react'
import {
  createHealthRecord,
  deleteHealthRecord,
  listHealthRecords,
  updateHealthRecord,
} from '../../../services/healthRecordsService.js'
import { formatDate } from '../../../utils/dates.js'
import Alert from '../../ui/Alert/Alert.jsx'
import Button from '../../ui/Button/Button.jsx'
import ConfirmDialog from '../../ui/ConfirmDialog/ConfirmDialog.jsx'
import Dialog from '../../ui/Dialog/Dialog.jsx'
import Spinner from '../../ui/Spinner/Spinner.jsx'
import HealthRecordForm from '../HealthRecordForm/HealthRecordForm.jsx'
import HealthTimeline from '../HealthTimeline/HealthTimeline.jsx'

export default function HealthSection({ animal, onChanged }) {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async () => {

    try {
      const body = await listHealthRecords(animal.id)
      setRecords(body.data ?? [])
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [animal.id])

  useEffect(() => {
    load()
  }, [load])

  const activeWithdrawals = records.filter((record) => record.withdrawal_active)

  function openCreate() {
    setEditing(null)
    setFormError('')
    setOpen(true)
  }

  function openEdit(record) {
    setEditing(record)
    setFormError('')
    setOpen(true)
  }

  async function handleSubmit(values) {
    setSaving(true)
    setFormError('')

    try {
      if (editing) {
        await updateHealthRecord(animal.id, editing.id, values)
      } else {
        await createHealthRecord(animal.id, values)
      }
      setOpen(false)
      await load()
      onChanged?.()
    } catch (err) {
      setFormError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    setDeleting(true)

    try {
      await deleteHealthRecord(animal.id, toDelete.id)
      setToDelete(null)
      await load()
      onChanged?.()
    } finally {
      setDeleting(false)
    }
  }

  return (
    <section className="card shadow-sm">
      <div className="card-header bg-white d-flex justify-content-between align-items-center gap-2">
        <h2 className="h5 mb-0">Historial sanitario</h2>
        <Button size="sm" onClick={openCreate}>
          Registrar evento
        </Button>
      </div>

      <div className="card-body">
        {activeWithdrawals.map((record) => (
          <Alert key={record.id} variant="warning" title="Período de retiro activo">
            {record.product_name}: no vender ni consumir hasta el{' '}
            {formatDate(record.withdrawal_end_date)}.
          </Alert>
        ))}

        {loading ? (
          <div className="d-flex align-items-center gap-2 text-body-secondary">
            <Spinner />
            Cargando historial...
          </div>
        ) : error ? (
          <Alert variant="danger">{error}</Alert>
        ) : (
          <HealthTimeline records={records} onEdit={openEdit} onDelete={setToDelete} />
        )}
      </div>

      <Dialog
        open={open}
        title={editing ? 'Editar evento sanitario' : 'Registrar evento sanitario'}
        onClose={() => setOpen(false)}
      >
        <HealthRecordForm
          initialValue={editing ?? {}}
          onSubmit={handleSubmit}
          loading={saving}
          error={formError}
          submitLabel={editing ? 'Guardar cambios' : 'Registrar evento'}
        />
      </Dialog>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Eliminar registro sanitario"
        message={`¿Eliminar el registro de ${toDelete?.product_name ?? ''}? Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar"
        variant="danger"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </section>
  )
}
