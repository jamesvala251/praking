import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function OperatorDashboard() {
  const { user, logout } = useAuth()
  
  const menuCards = [
    {
      title: 'New Ticket',
      description: 'Create entry ticket',
      icon: '📝',
      to: '/new',
      color: 'bg-blue-600 hover:bg-blue-700',
    },
    {
      title: 'Exit / Billing',
      description: 'Process vehicle exit',
      icon: '🚗',
      to: '/exit',
      color: 'bg-green-600 hover:bg-green-700',
    },
    {
      title: 'View Tickets',
      description: 'View all tickets',
      icon: '🎫',
      to: '/tickets',
      color: 'bg-purple-600 hover:bg-purple-700',
    },
    {
      title: 'Daily Summary',
      description: 'View today\'s report',
      icon: '📊',
      to: '/summary',
      color: 'bg-indigo-600 hover:bg-indigo-700',
    },
  ]
  
  if (user?.role === 'admin') {
    menuCards.push({
      title: 'Admin Panel',
      description: 'Manage system',
      icon: '⚙️',
      to: '/admin',
      color: 'bg-slate-700 hover:bg-slate-800',
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Parking Management</h1>
              <p className="text-xs sm:text-sm text-gray-600">Rajkot Railway Junction</p>
            </div>
            <div className="flex items-center space-x-3 sm:space-x-4 w-full sm:w-auto justify-between sm:justify-end">
              <div className="text-right sm:text-left">
                <p className="text-xs sm:text-sm font-medium text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
              <button
                onClick={logout}
                className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition whitespace-nowrap"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Operator Dashboard</h2>
          <p className="text-sm sm:text-base text-gray-600">Select an action to continue</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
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
      </main>
    </div>
  )
}

