import { createContext } from 'react'

// Estado de la sesión del backoffice: { user, loading, login, logout }.
export const AuthContext = createContext(null)
