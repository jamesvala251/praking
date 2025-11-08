import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../lib/api'
import { printReceipt } from '../lib/print'

export default function ExitTicket() {
  const [id, setId] = useState('')
  const [ticket, setTicket] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const nav = useNavigate()

  const closeTicket = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      // Backend now supports both ID and ticket_no directly
      const { data } = await api.put(`/tickets/${id}/exit`)
      setTicket(data)
      // Fetch settings for receipt
      api.get('/settings').then(r => {
        if (r.data) printReceipt(data, r.data)
      }).catch(() => {})
    } catch (e) {
      const errorMsg = e.response?.data?.message || e.response?.data?.error || e.message || 'Ticket not found or already closed'
      setError(errorMsg)
      console.error('Exit ticket error:', e.response?.data || e)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Vehicle Exit & Billing</h1>
            <p className="text-gray-600">Process vehicle exit and calculate charges</p>
          </div>

          {ticket ? (
            <div className="space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Exit Processed</h2>
                    <p className="text-sm text-gray-600">Ticket #{ticket.ticket_no}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Entry Time</p>
                  <p className="text-lg font-semibold">{new Date(ticket.entry_time).toLocaleString()}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Exit Time</p>
                  <p className="text-lg font-semibold">{new Date(ticket.exit_time).toLocaleString()}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Vehicle Type</p>
                  <p className="text-lg font-semibold uppercase">{ticket.vehicle_type}</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                  <p className="text-sm text-blue-600 mb-1">Total Charge</p>
                  <p className="text-2xl font-bold text-blue-700">₹{ticket.charge || 0}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  onClick={async () => {
                    try {
                      const { data: settings } = await api.get('/settings')
                      printReceipt(ticket, settings)
                    } catch {
                      printReceipt(ticket, null)
                    }
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition shadow-lg hover:shadow-xl"
                >
                  🖨️ Print Receipt
                </button>
                <button
                  onClick={() => { setTicket(null); setId('') }}
                  className="w-full sm:w-auto px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                  Process Another
                </button>
                <button
                  onClick={() => nav('/')}
                  className="w-full sm:w-auto px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                  Dashboard
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={closeTicket} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ticket ID or Ticket Number *</label>
                <input
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                  placeholder="Enter ticket ID or number"
                  value={id}
                  onChange={e => setId(e.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition disabled:opacity-50 shadow-lg hover:shadow-xl"
                >
                  {loading ? 'Processing...' : 'Process Exit'}
                </button>
                <button
                  type="button"
                  onClick={() => nav('/')}
                  className="w-full sm:w-auto px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

