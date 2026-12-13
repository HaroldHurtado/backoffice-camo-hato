import { EVENT_TYPE_OPTIONS, labelFor } from '../../../constants/animals.js'
import { formatDate } from '../../../utils/dates.js'
import Badge from '../../ui/Badge/Badge.jsx'
import Button from '../../ui/Button/Button.jsx'

export default function HealthTimeline({ records, onEdit, onDelete }) {
  if (records.length === 0) {
    return <p className="text-body-secondary mb-0">Sin eventos sanitarios registrados.</p>
  }

  return (
    <div className="table-responsive">
      <table className="table align-middle mb-0">
        <thead>
          <tr>
            <th scope="col">Fecha</th>
            <th scope="col">Evento</th>
            <th scope="col">Producto</th>
            <th scope="col">Dosis/vía</th>
            <th scope="col">Retiro</th>
            <th scope="col">Próxima dosis</th>
            <th scope="col" className="text-end">
              <span className="visually-hidden">Acciones</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record.id}>
              <td>{formatDate(record.event_date)}</td>
              <td>{labelFor(EVENT_TYPE_OPTIONS, record.event_type)}</td>
              <td>{record.product_name}</td>
              <td>{record.dosage}</td>
              <td>
                {record.withdrawal_active ? (
                  <Badge variant="danger">Retiro activo hasta {formatDate(record.withdrawal_end_date)}</Badge>
                ) : record.withdrawal_days > 0 ? (
                  <span className="text-body-secondary small">{record.withdrawal_days} días</span>
                ) : (
                  '—'
                )}
              </td>
              <td>{formatDate(record.next_due_date)}</td>
              <td className="text-end text-nowrap">
                <Button variant="outline" size="sm" className="me-2" onClick={() => onEdit(record)}>
                  Editar
                </Button>
                <Button variant="danger" size="sm" onClick={() => onDelete(record)}>
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
