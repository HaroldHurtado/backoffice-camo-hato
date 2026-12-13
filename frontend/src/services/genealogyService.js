import { apiRequest } from './apiClient'

export function createGenealogy(animalId, genealogy) {
  return apiRequest(`/herd/animals/${animalId}/genealogy`, {
    method: 'POST',
    body: JSON.stringify({ genealogy }),
  })
}

export function updateGenealogy(animalId, genealogy) {
  return apiRequest(`/herd/animals/${animalId}/genealogy`, {
    method: 'PATCH',
    body: JSON.stringify({ genealogy }),
  })
}

export function deleteGenealogy(animalId) {
  return apiRequest(`/herd/animals/${animalId}/genealogy`, { method: 'DELETE' })
}
