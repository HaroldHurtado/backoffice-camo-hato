import { useCallback, useEffect, useState } from 'react'
import { fetchHealth } from '../services/healthService.js'

const INITIAL_STATE = { loading: true, data: null, error: null }

export function useHealthStatus() {
  const [state, setState] = useState(INITIAL_STATE)

  const load = useCallback(async () => {
    setState((previous) => ({ ...previous, loading: true, error: null }))

    try {
      const body = await fetchHealth()
      setState({ loading: false, data: body.data, error: null })
    } catch (error) {
      setState({ loading: false, data: null, error: error.message })
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return { ...state, reload: load }
}
