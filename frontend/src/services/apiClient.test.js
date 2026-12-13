import { afterEach, describe, expect, it, vi } from 'vitest'

function jsonResponse(body, { ok = true, status = 200 } = {}) {
  return Promise.resolve({ ok, status, json: () => Promise.resolve(body) })
}

describe('apiClient', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.resetModules()
  })

  it('pide el token CSRF y lo envía en peticiones mutables', async () => {
    const fetchMock = vi
      .fn()
      .mockImplementationOnce(() => jsonResponse({ data: { csrf_token: 'csrf-123' }, errors: [] }))
      .mockImplementationOnce(() => jsonResponse({ data: { ok: true }, errors: [] }))
    vi.stubGlobal('fetch', fetchMock)

    const { apiRequest } = await import('./apiClient.js')
    await apiRequest('/auth/session', { method: 'POST', body: '{}' })

    expect(fetchMock.mock.calls[0][0]).toBe('/api/v1/csrf')
    expect(fetchMock.mock.calls[1][1].headers['X-CSRF-Token']).toBe('csrf-123')
  })

  it('no pide CSRF en peticiones GET', async () => {
    const fetchMock = vi.fn().mockImplementationOnce(() => jsonResponse({ data: {}, errors: [] }))
    vi.stubGlobal('fetch', fetchMock)

    const { apiRequest } = await import('./apiClient.js')
    await apiRequest('/auth/session')

    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock.mock.calls[0][1].headers['X-CSRF-Token']).toBeUndefined()
  })

  it('propaga el mensaje de error del backend', async () => {
    const fetchMock = vi
      .fn()
      .mockImplementationOnce(() =>
        jsonResponse({ data: null, errors: ['Email o contraseña inválidos'] }, { ok: false, status: 401 }),
      )
    vi.stubGlobal('fetch', fetchMock)

    const { apiRequest } = await import('./apiClient.js')

    await expect(apiRequest('/auth/session')).rejects.toThrow('Email o contraseña inválidos')
  })
})
