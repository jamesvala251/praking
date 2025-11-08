import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../lib/api'
import { useAuth } from '../../auth/AuthContext'

export default function AdminDashboard() {
  const [kpi, setKpi] = useState(null)
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    api.get('/admin/dashboard').then(r => {
      setKpi(r.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  const menuCards = [
    { title: 'Tariff Management', description: 'Manage parking rates', icon: '💰', to: '/admin/tariffs', color: 'bg-blue-600 hover:bg-blue-700' },
    { title: 'Operators', description: 'Manage operators', icon: '👥', to: '/admin/operators', color: 'bg-indigo-600 hover:bg-indigo-700' },
    { title: 'Reports', description: 'View & export reports', icon: '📊', to: '/admin/reports', color: 'bg-emerald-600 hover:bg-emerald-700' },
    { title: 'Settings', description: 'System settings', icon: '⚙️', to: '/admin/settings', color: 'bg-slate-700 hover:bg-slate-800' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-xs sm:text-sm text-gray-600">Parking Management System</p>
            </div>
            <div className="flex items-center space-x-4 w-full sm:w-auto justify-end">
              <Link to="/" className="px-4 py-2 text-xs sm:text-sm text-gray-700 hover:text-gray-900 whitespace-nowrap">← Back</Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Overview</h2>
          <p className="text-sm sm:text-base text-gray-600">System statistics and quick actions</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <KPICard
            title="Total Tickets"
            value={kpi?.total_tickets || 0}
            icon="🎫"
            color="bg-blue-500"
            change="+12%"
          />
          <KPICard
            title="Total Revenue"
            value={`₹${(kpi?.revenue || 0).toLocaleString('en-IN')}`}
            icon="💰"
            color="bg-green-500"
            change="+8%"
          />
          <KPICard
            title="Operators"
            value={kpi?.operators || 0}
            icon="👥"
            color="bg-indigo-500"
          />
          <KPICard
            title="Active Shifts"
            value={kpi?.open_shifts || 0}
            icon="🔄"
            color="bg-orange-500"
          />
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuCards.map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className={`${card.color} text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1`}
              >
                <div className="text-4xl mb-4">{card.icon}</div>
                <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                <p className="text-blue-100 text-sm">{card.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

function KPICard({ title, value, icon, color, change }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`${color} w-12 h-12 rounded-lg flex items-center justify-center text-2xl`}>
          {icon}
        </div>
        {change && (
          <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-1 rounded">
            {change}
          </span>
        )}
      </div>
      <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  )
}
