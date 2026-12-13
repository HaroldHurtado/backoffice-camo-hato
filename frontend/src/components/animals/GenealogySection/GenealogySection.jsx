import { useEffect, useState } from 'react'
import { CONCEPTION_TYPE_OPTIONS, labelFor } from '../../../constants/animals.js'
import { listAnimals } from '../../../services/animalsService.js'
import { createGenealogy, deleteGenealogy, updateGenealogy } from '../../../services/genealogyService.js'
import Button from '../../ui/Button/Button.jsx'
import ConfirmDialog from '../../ui/ConfirmDialog/ConfirmDialog.jsx'
import Dialog from '../../ui/Dialog/Dialog.jsx'
import GenealogyForm from '../GenealogyForm/GenealogyForm.jsx'

function ParentLine({ label, parent }) {
  return (
    <>
      <dt className="col-sm-3">{label}</dt>
      <dd className="col-sm-9 mb-1">
        {parent ? `${parent.ear_tag_code}${parent.name_or_number ? ` · ${parent.name_or_number}` : ''}` : 'Sin registrar'}
      </dd>
    </>
  )
}

export default function GenealogySection({ animal, onChanged }) {
  const genealogy = animal.genealogy
  const [open, setOpen] = useState(false)
  const [confirmRemove, setConfirmRemove] = useState(false)
  const [parents, setParents] = useState([])
  const [loadingParents, setLoadingParents] = useState(false)
  const [saving, setSaving] = useState(false)
  const [removing, setRemoving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return undefined

    let active = true

    listAnimals({})
      .then((body) => {
        if (active) setParents(body.data ?? [])
      })
      .catch((err) => {
        if (active) setError(err.message)
      })
      .finally(() => {
        if (active) setLoadingParents(false)
      })

    return () => {
      active = false
    }
  }, [open])

  async function handleSubmit(values) {
    setSaving(true)

    try {
      if (genealogy) {
        await updateGenealogy(animal.id, values)
      } else {
        await createGenealogy(animal.id, values)
      }
      setOpen(false)
      onChanged()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleRemove() {
    setRemoving(true)

    try {
      await deleteGenealogy(animal.id)
      setConfirmRemove(false)
      onChanged()
    } finally {
      setRemoving(false)
    }
  }

  return (
    <section className="card shadow-sm">
      <div className="card-header bg-white d-flex justify-content-between align-items-center gap-2">
        <h2 className="h5 mb-0">Genealogía</h2>
        <div className="d-flex gap-2">
          {genealogy && (
            <Button variant="outline" size="sm" onClick={() => setConfirmRemove(true)}>
              Desvincular
            </Button>
          )}
          <Button
            size="sm"
            onClick={() => {
              setError('')
              setLoadingParents(true)
              setOpen(true)
            }}
          >
            {genealogy ? 'Editar genealogía' : 'Agregar genealogía'}
          </Button>
        </div>
      </div>

      <div className="card-body">
        {genealogy ? (
          <dl className="row mb-0">
            <ParentLine label="Padre" parent={genealogy.sire} />
            <ParentLine label="Madre" parent={genealogy.dam} />
            <dt className="col-sm-3">Concepción</dt>
            <dd className="col-sm-9">{labelFor(CONCEPTION_TYPE_OPTIONS, genealogy.conception_type)}</dd>
          </dl>
        ) : (
          <p className="text-body-secondary mb-0">
            Sin genealogía registrada. Solo se crea si conoces al padre, a la madre o a ambos.
          </p>
        )}
      </div>

      <Dialog
        open={open}
        title={genealogy ? 'Editar genealogía' : 'Agregar genealogía'}
        onClose={() => setOpen(false)}
      >
        {loadingParents ? (
          <p className="text-body-secondary mb-0">Cargando animales...</p>
        ) : (
          <GenealogyForm
            animal={animal}
            parents={parents}
            initialValue={genealogy ?? {}}
            onSubmit={handleSubmit}
            loading={saving}
            error={error}
          />
        )}
      </Dialog>

      <ConfirmDialog
        open={confirmRemove}
        title="Desvincular genealogía"
        message="Se eliminará la ficha de genealogía. El animal y su historial se conservan."
        confirmLabel="Desvincular"
        variant="danger"
        loading={removing}
        onConfirm={handleRemove}
        onCancel={() => setConfirmRemove(false)}
      />
    </section>
  )
}
