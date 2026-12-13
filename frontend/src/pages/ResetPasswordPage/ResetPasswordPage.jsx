import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import AuthCard from '../../components/auth/AuthCard/AuthCard.jsx'
import Alert from '../../components/ui/Alert/Alert.jsx'
import Button from '../../components/ui/Button/Button.jsx'
import FormField from '../../components/ui/FormField/FormField.jsx'
import { resetPassword } from '../../services/authService.js'

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') ?? ''
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      await resetPassword({ token, password, passwordConfirmation: confirmation })
      setDone(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard
      title="Nueva contraseña"
      subtitle="Elige una contraseña de al menos 8 caracteres"
      footer={
        <div className="text-center">
          <Link to="/" className="small">
            Volver al inicio de sesión
          </Link>
        </div>
      }
    >
      {!token && (
        <Alert variant="danger">
          El enlace no es válido o está incompleto. Solicita uno nuevo desde «¿Olvidaste tu
          contraseña?».
        </Alert>
      )}

      {done ? (
        <Alert variant="success">
          Tu contraseña se actualizó. Ya puedes{' '}
          <Link to="/" className="alert-link">
            iniciar sesión
          </Link>
          .
        </Alert>
      ) : (
        token && (
          <form onSubmit={handleSubmit} noValidate>
            {error && <Alert variant="danger">{error}</Alert>}

            <FormField
              id="reset-password"
              label="Nueva contraseña"
              type="password"
              autoComplete="new-password"
              value={password}
              required
              onChange={(event) => setPassword(event.target.value)}
            />

            <FormField
              id="reset-password-confirmation"
              label="Repetir contraseña"
              type="password"
              autoComplete="new-password"
              value={confirmation}
              required
              onChange={(event) => setConfirmation(event.target.value)}
            />

            <Button type="submit" loading={loading} className="w-100">
              Guardar contraseña
            </Button>
          </form>
        )
      )}
    </AuthCard>
  )
}
