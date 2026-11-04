import { Routes, Route, Navigate } from 'react-router-dom'
import InvitationPage from './pages/InvitationPage'

function App() {
  return (
    <Routes>
      {/* Ruta por defecto redirige a la plantilla de demostración */}
      <Route path="/" element={<Navigate to="/i/demo-boda" replace />} />

      {/* Ruta pública de la plantilla de boda */}
      <Route path="/i/:slug" element={<InvitationPage />} />

      {/* Ruta 404 */}
      <Route path="*" element={
        <div className="min-h-screen flex items-center justify-center bg-stone-100 text-stone-700">
          <h1 className="text-2xl font-serif">Página no encontrada (404)</h1>
        </div>
      } />
    </Routes>
  )
}

export default App
