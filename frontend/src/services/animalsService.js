import { apiRequest } from './apiClient'

function queryString(filters = {}) {
  const params = new URLSearchParams()

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) params.append(key, value)
  })

  const query = params.toString()
  return query ? `?${query}` : ''
}

export function listAnimals(filters = {}) {
  return apiRequest(`/herd/animals${queryString(filters)}`)
}

export function getAnimal(id) {
  return apiRequest(`/herd/animals/${id}`)
}

export function createAnimal(animal) {
  return apiRequest('/herd/animals', {
    method: 'POST',
    body: JSON.stringify({ animal }),
  })
}

export function updateAnimal(id, animal) {
  return apiRequest(`/herd/animals/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ animal }),
  })
}

export function archiveAnimal(id, archiveStatus = 'archived') {
  return apiRequest(`/herd/animals/${id}?archive_status=${archiveStatus}`, { method: 'DELETE' })
}
