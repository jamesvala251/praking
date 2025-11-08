import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../lib/api'

export default function Tariffs() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ duration_hours: 2, rate: 15, vehicle_type: '2w' })
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  const load = () => {
    api.get('/tariffs').then(r => setItems(r.data))
  }

  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/tariffs', form)
      setForm({ duration_hours: 2, rate: 15, vehicle_type: '2w' })
      load()
    } catch (e) {
      alert('Failed to create tariff')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this tariff?')) return
    try {
      await api.delete(`/tariffs/${id}`)
      load()
    } catch (e) {
      alert('Failed to delete tariff')
    }
  }

  const grouped = items.reduce((acc, item) => {
    if (!acc[item.vehicle_type]) acc[item.vehicle_type] = []
    acc[item.vehicle_type].push(item)
    return acc
  }, {})

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Tariff Management</h1>
            <p className="text-sm sm:text-base text-gray-600">Manage parking rates for different vehicle types</p>
          </div>
          <button
            onClick={() => nav('/admin')}
            className="w-full sm:w-auto px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
          >
            ← Back
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Tariff</h2>
          <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Duration (Hours)</label>
              <input
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                type="number"
                min="1"
                value={form.duration_hours}
                onChange={e => setForm({...form, duration_hours: +e.target.value})}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Rate (₹)</label>
              <input
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                type="number"
                min="0"
                step="0.01"
                value={form.rate}
                onChange={e => setForm({...form, rate: +e.target.value})}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Type</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={form.vehicle_type}
                onChange={e => setForm({...form, vehicle_type: e.target.value})}
              >
                <option value="2w">🛵 2-Wheeler</option>
                <option value="4w">🚗 4-Wheeler</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition disabled:opacity-50"
              >
                {loading ? 'Adding...' : 'Add Tariff'}
              </button>
            </div>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {['2w', '4w'].map(type => (
            <div key={type} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
                <h3 className="text-xl font-bold text-white">
                  {type === '2w' ? '🛵 2-Wheeler' : '🚗 4-Wheeler'} Tariffs
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rate</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {grouped[type]?.length > 0 ? (
                      grouped[type].map(t => (
                        <tr key={t.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {t.duration_hours} {t.duration_hours === 1 ? 'Hour' : 'Hours'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            <span className="font-semibold text-green-600">₹{t.rate}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                            <button
                              onClick={() => handleDelete(t.id)}
                              className="text-red-600 hover:text-red-800 font-medium"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="px-6 py-8 text-center text-gray-500">
                          No tariffs defined
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
