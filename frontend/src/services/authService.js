import { apiRequest } from './apiClient'

// Sesión del backoffice (cookie + CSRF).
export function fetchCurrentUser() {
  return apiRequest('/auth/session')
}

export function login(email, password) {
  return apiRequest('/auth/session', {
    method: 'POST',
    body: JSON.stringify({ user: { email, password } }),
  })
}

export function logout() {
  return apiRequest('/auth/session', { method: 'DELETE' })
}

// Recuperación de contraseña.
export function requestPasswordReset(email) {
  return apiRequest('/auth/password', {
    method: 'POST',
    body: JSON.stringify({ user: { email } }),
  })
}

export function resetPassword({ token, password, passwordConfirmation }) {
  return apiRequest('/auth/password', {
    method: 'PUT',
    body: JSON.stringify({
      user: {
        reset_password_token: token,
        password,
        password_confirmation: passwordConfirmation,
      },
    }),
  })
}
