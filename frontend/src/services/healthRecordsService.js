import { apiRequest } from './apiClient'

export function listHealthRecords(animalId) {
  return apiRequest(`/herd/animals/${animalId}/health_records`)
}

export function createHealthRecord(animalId, healthRecord) {
  return apiRequest(`/herd/animals/${animalId}/health_records`, {
    method: 'POST',
    body: JSON.stringify({ health_record: healthRecord }),
  })
}

export function updateHealthRecord(animalId, id, healthRecord) {
  return apiRequest(`/herd/animals/${animalId}/health_records/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ health_record: healthRecord }),
  })
}

export function deleteHealthRecord(animalId, id) {
  return apiRequest(`/herd/animals/${animalId}/health_records/${id}`, { method: 'DELETE' })
}
