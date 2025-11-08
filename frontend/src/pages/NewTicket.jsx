import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../lib/api'
import { useAuth } from '../auth/AuthContext'
import { printReceipt } from '../lib/print'

export default function NewTicket() {
  const [vehicleType, setVehicleType] = useState('2w')
  const [vehicleNo, setVehicleNo] = useState('')
  const [shiftId, setShiftId] = useState('')
  const [created, setCreated] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { user } = useAuth()
  const nav = useNavigate()

  useEffect(() => {
    // Auto-start shift if not already active
    api.post('/start-shift').then(r => setShiftId(r.data.id)).catch(() => {
      // If shift already exists, try to get active shift
      // For now, just use a default shift_id
      setShiftId(1)
    })
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await api.post('/tickets', {
        vehicle_type: vehicleType,
        vehicle_no: vehicleNo || null,
        shift_id: shiftId || 1
      })
      setCreated(data)
    } catch (e) {
      setError(e.response?.data?.message || 'Failed to create ticket')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">New Ticket Entry</h1>
            <p className="text-gray-600">Create a new parking ticket</p>
          </div>

          {created ? (
            <div className="text-center py-8">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Ticket Created Successfully!</h2>
              <div className="bg-gray-50 rounded-lg p-4 sm:p-6 mb-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Ticket Number</p>
                    <p className="text-lg font-semibold">{created.ticket_no}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Vehicle Type</p>
                    <p className="text-lg font-semibold uppercase">{created.vehicle_type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Entry Time</p>
                    <p className="text-lg font-semibold">{new Date(created.entry_time).toLocaleString()}</p>
                  </div>
                  {created.vehicle_no && (
                    <div>
                      <p className="text-sm text-gray-600">Vehicle Number</p>
                      <p className="text-lg font-semibold">{created.vehicle_no}</p>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6">
                <button
                  onClick={async () => {
                    try {
                      const { data: settings } = await api.get('/settings')
                      printReceipt(created, settings)
                    } catch {
                      printReceipt(created, null)
                    }
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition shadow-lg hover:shadow-xl"
                >
                  🖨️ Print Receipt
                </button>
                <button
                  onClick={() => nav('/')}
                  className="w-full sm:w-auto px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Type *</label>
                <select
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={vehicleType}
                  onChange={e => setVehicleType(e.target.value)}
                  required
                >
                  <option value="2w">🛵 2-Wheeler</option>
                  <option value="4w">🚗 4-Wheeler</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Number (Optional)</label>
                <input
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., GJ-03-AB-1234"
                  value={vehicleNo}
                  onChange={e => setVehicleNo(e.target.value.toUpperCase())}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition disabled:opacity-50 shadow-lg hover:shadow-xl"
                >
                  {loading ? 'Creating...' : 'Create Ticket'}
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
