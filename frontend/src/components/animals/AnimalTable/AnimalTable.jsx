import { Link } from 'react-router-dom'
import {
  GENDER_OPTIONS,
  HERD_CATEGORY_OPTIONS,
  STATUS_BADGE_VARIANTS,
  STATUS_OPTIONS,
  labelFor,
} from '../../../constants/animals.js'
import Badge from '../../ui/Badge/Badge.jsx'

export default function AnimalTable({ animals }) {
  if (animals.length === 0) {
    return <p className="text-body-secondary mb-0">No hay animales que coincidan con la búsqueda.</p>
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th scope="col">Arete</th>
            <th scope="col">Nombre/número</th>
            <th scope="col">Sexo</th>
            <th scope="col">Categoría</th>
            <th scope="col">Peso (kg)</th>
            <th scope="col">Estado</th>
            <th scope="col" className="text-end">
              <span className="visually-hidden">Acciones</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {animals.map((animal) => (
            <tr key={animal.id}>
              <td className="fw-semibold">{animal.ear_tag_code}</td>
              <td>{animal.name_or_number || '—'}</td>
              <td>{labelFor(GENDER_OPTIONS, animal.gender)}</td>
              <td>{labelFor(HERD_CATEGORY_OPTIONS, animal.herd_category)}</td>
              <td>{animal.current_weight_kg ?? '—'}</td>
              <td>
                <Badge variant={STATUS_BADGE_VARIANTS[animal.status] ?? 'secondary'}>
                  {labelFor(STATUS_OPTIONS, animal.status)}
                </Badge>
              </td>
              <td className="text-end">
                <Link className="btn btn-sm btn-outline-secondary" to={`/animales/${animal.id}`}>
                  Ver ficha
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
