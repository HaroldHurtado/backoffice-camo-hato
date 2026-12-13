import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout/AppLayout.jsx'
import HomePage from './pages/HomePage/HomePage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
