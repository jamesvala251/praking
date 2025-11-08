import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import OperatorDashboard from './pages/OperatorDashboard.jsx'
import NewTicket from './pages/NewTicket.jsx'
import ExitTicket from './pages/ExitTicket.jsx'
import DailySummary from './pages/DailySummary.jsx'
import TicketsList from './pages/TicketsList.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import Tariffs from './pages/admin/Tariffs.jsx'
import Operators from './pages/admin/Operators.jsx'
import Reports from './pages/admin/Reports.jsx'
import Settings from './pages/admin/Settings.jsx'
import { AuthProvider, useAuth } from './auth/AuthContext.jsx'

function PrivateRoute({ children, role }) {
  const { user, loading } = useAuth()
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }
  
  if (!user) return <Navigate to="/login" />
  if (role && user.role !== role) return <Navigate to="/" />
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<PrivateRoute><OperatorDashboard /></PrivateRoute>} />
          <Route path="/new" element={<PrivateRoute><NewTicket /></PrivateRoute>} />
          <Route path="/exit" element={<PrivateRoute><ExitTicket /></PrivateRoute>} />
          <Route path="/summary" element={<PrivateRoute><DailySummary /></PrivateRoute>} />
          <Route path="/tickets" element={<PrivateRoute><TicketsList /></PrivateRoute>} />

          <Route path="/admin" element={<PrivateRoute role="admin"><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/tariffs" element={<PrivateRoute role="admin"><Tariffs /></PrivateRoute>} />
          <Route path="/admin/operators" element={<PrivateRoute role="admin"><Operators /></PrivateRoute>} />
          <Route path="/admin/reports" element={<PrivateRoute role="admin"><Reports /></PrivateRoute>} />
          <Route path="/admin/settings" element={<PrivateRoute role="admin"><Settings /></PrivateRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
