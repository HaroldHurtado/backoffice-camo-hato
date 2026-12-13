const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api/v1'

// Token CSRF de la sesión del backoffice. Se renueva con GET /api/v1/csrf.
let csrfToken = null

export function setCsrfToken(token) {
  csrfToken = token
}

async function ensureCsrfToken() {
  if (csrfToken) return csrfToken

  const body = await apiRequest('/csrf')
  csrfToken = body?.data?.csrf_token ?? null
  return csrfToken
}

function errorMessage(body, status) {
  const first = body?.errors?.[0]
  if (typeof first === 'string') return first
  return first?.message ?? `Error ${status}`
}

export async function apiRequest(path, options = {}) {
  const method = (options.method ?? 'GET').toUpperCase()
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...options.headers,
  }

  // Las peticiones que cambian estado y usan la cookie de sesión necesitan CSRF.
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    const token = await ensureCsrfToken()
    if (token) headers['X-CSRF-Token'] = token
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'same-origin',
    ...options,
    method,
    headers,
  })

  const body = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(errorMessage(body, response.status))
  }

  return body
}
