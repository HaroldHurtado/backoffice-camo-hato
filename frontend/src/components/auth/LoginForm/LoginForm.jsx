import { useState } from 'react'
import Alert from '../../ui/Alert/Alert.jsx'
import Button from '../../ui/Button/Button.jsx'
import FormField from '../../ui/FormField/FormField.jsx'

// Formulario presentacional: no conoce la API, solo emite onSubmit.
export default function LoginForm({ onSubmit, loading = false, error = '' }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit({ email: email.trim(), password })
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {error && <Alert variant="danger">{error}</Alert>}

      <FormField
        id="login-email"
        label="Correo electrónico"
        type="email"
        autoComplete="username"
        placeholder="tu@correo.com"
        value={email}
        required
        onChange={(event) => setEmail(event.target.value)}
      />

      <FormField
        id="login-password"
        label="Contraseña"
        type="password"
        autoComplete="current-password"
        value={password}
        required
        onChange={(event) => setPassword(event.target.value)}
      />

      <Button type="submit" loading={loading} className="w-100">
        Iniciar sesión
      </Button>
    </form>
  )
}
