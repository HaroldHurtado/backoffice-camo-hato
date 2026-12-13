import { apiRequest } from './apiClient.js'

export function fetchHealth() {
  return apiRequest('/health')
}
