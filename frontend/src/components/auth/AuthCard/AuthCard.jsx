import Card from '../../ui/Card/Card.jsx'
import './AuthCard.css'

// Tarjeta centrada que comparten las pantallas de autenticación.
export default function AuthCard({ title, subtitle, footer, children }) {
  return (
    <div className="auth-page d-flex align-items-center justify-content-center min-vh-100 bg-body-tertiary px-3">
      <Card title={title} subtitle={subtitle} footer={footer} className="auth-card w-100">
        {children}
      </Card>
    </div>
  )
}
