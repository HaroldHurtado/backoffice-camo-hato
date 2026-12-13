import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthCard from '../../components/auth/AuthCard/AuthCard.jsx'
import Alert from '../../components/ui/Alert/Alert.jsx'
import Button from '../../components/ui/Button/Button.jsx'
import FormField from '../../components/ui/FormField/FormField.jsx'
import { requestPasswordReset } from '../../services/authService.js'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      await requestPasswordReset(email.trim())
      setSent(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard
      title="Recuperar contraseña"
      subtitle="Te enviaremos un enlace para crear una nueva"
      footer={
        <div className="text-center">
          <Link to="/" className="small">
            Volver al inicio de sesión
          </Link>
        </div>
      }
    >
      {sent ? (
        <Alert variant="success">
          Si el correo está registrado, recibirás un enlace para restablecer tu contraseña.
        </Alert>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          {error && <Alert variant="danger">{error}</Alert>}

          <FormField
            id="forgot-email"
            label="Correo electrónico"
            type="email"
            autoComplete="username"
            value={email}
            required
            onChange={(event) => setEmail(event.target.value)}
          />

          <Button type="submit" loading={loading} className="w-100">
            Enviar instrucciones
          </Button>
        </form>
      )}
    </AuthCard>
  )
}
