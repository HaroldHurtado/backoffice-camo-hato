import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import AuthCard from '../../components/auth/AuthCard/AuthCard.jsx'
import LoginForm from '../../components/auth/LoginForm/LoginForm.jsx'
import Spinner from '../../components/ui/Spinner/Spinner.jsx'
import { useAuth } from '../../hooks/useAuth.js'

export default function LoginPage() {
  const { user, loading: sessionLoading, login } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (sessionLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <Spinner />
      </div>
    )
  }

  if (user) {
    return <Navigate to="/animales" replace />
  }

  async function handleLogin({ email, password }) {
    setLoading(true)
    setError('')

    try {
      await login(email, password)
      navigate('/animales', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard
      title="Backoffice CamoHato"
      subtitle="Inicia sesión para continuar"
      footer={
        <div className="text-center">
          <Link to="/forgot-password" className="small">
            ¿Olvidaste tu contraseña?
          </Link>
        </div>
      }
    >
      <LoginForm onSubmit={handleLogin} loading={loading} error={error} />
    </AuthCard>
  )
}
