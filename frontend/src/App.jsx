import { Navigate, Route, Routes } from 'react-router-dom'
import RequireAuth from './components/auth/RequireAuth/RequireAuth.jsx'
import AppLayout from './components/layout/AppLayout/AppLayout.jsx'
import AnimalDetailPage from './pages/AnimalDetailPage/AnimalDetailPage.jsx'
import AnimalFormPage from './pages/AnimalFormPage/AnimalFormPage.jsx'
import AnimalsPage from './pages/AnimalsPage/AnimalsPage.jsx'
import ForgotPasswordPage from './pages/ForgotPasswordPage/ForgotPasswordPage.jsx'
import LoginPage from './pages/LoginPage/LoginPage.jsx'
import ResetPasswordPage from './pages/ResetPasswordPage/ResetPasswordPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route index element={<LoginPage />} />
      <Route path="forgot-password" element={<ForgotPasswordPage />} />
      <Route path="reset-password" element={<ResetPasswordPage />} />

      <Route element={<RequireAuth />}>
        <Route element={<AppLayout />}>
          <Route path="animales" element={<AnimalsPage />} />
          <Route path="animales/nuevo" element={<AnimalFormPage />} />
          <Route path="animales/:id" element={<AnimalDetailPage />} />
          <Route path="animales/:id/editar" element={<AnimalFormPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
