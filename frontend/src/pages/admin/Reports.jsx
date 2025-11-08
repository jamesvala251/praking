import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../lib/api'

export default function Reports() {
  const [activeTab, setActiveTab] = useState('collection')
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    start_date: new Date().toISOString().split('T')[0],
    end_date: new Date().toISOString().split('T')[0],
    operator_id: '',
  })
  const [collectionData, setCollectionData] = useState(null)
  const [operatorsData, setOperatorsData] = useState([])
  const [shiftsData, setShiftsData] = useState(null)
  const nav = useNavigate()

  useEffect(() => {
    loadData()
  }, [activeTab, filters])

  const loadData = async () => {
    setLoading(true)
    try {
      if (activeTab === 'collection') {
        const params = new URLSearchParams()
        if (filters.start_date) params.append('start_date', filters.start_date)
        if (filters.end_date) params.append('end_date', filters.end_date)
        if (filters.operator_id) params.append('operator_id', filters.operator_id)
        const { data } = await api.get(`/admin/reports/collection?${params.toString()}`)
        setCollectionData(data)
      } else if (activeTab === 'operators') {
        const { data } = await api.get('/admin/reports/operators')
        setOperatorsData(data)
      } else if (activeTab === 'shifts') {
        const params = new URLSearchParams()
        if (filters.start_date) params.append('start_date', filters.start_date)
        if (filters.end_date) params.append('end_date', filters.end_date)
        const { data } = await api.get(`/admin/reports/shifts?${params.toString()}`)
        setShiftsData(data)
      }
    } catch (e) {
      console.error('Failed to load reports', e)
    } finally {
      setLoading(false)
    }
  }

  const exportCSV = (data, filename) => {
    if (!data || data.length === 0) return
    
    const headers = Object.keys(data[0])
    const csv = [
      headers.join(','),
      ...data.map(row => headers.map(header => `"${row[header] || ''}"`).join(','))
    ].join('\n')
    
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const exportCollectionCSV = () => {
    if (!collectionData?.tickets) return
    const csvData = collectionData.tickets.map(t => ({
      'Ticket No': t.ticket_no,
      'Vehicle Type': t.vehicle_type,
      'Vehicle No': t.vehicle_no || '',
      'Entry Time': new Date(t.entry_time).toLocaleString(),
      'Exit Time': t.exit_time ? new Date(t.exit_time).toLocaleString() : '',
      'Charge': t.charge || 0,
      'Operator': t.operator?.name || '',
      'Status': t.status,
    }))
    exportCSV(csvData, `collection-report-${filters.start_date}-${filters.end_date}.csv`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Reports & Analytics</h1>
            <p className="text-sm sm:text-base text-gray-600">View detailed reports and export data</p>
          </div>
          <button
            onClick={() => nav('/admin')}
            className="w-full sm:w-auto px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
          >
            ← Back
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px overflow-x-auto">
              {[
                { id: 'collection', label: 'Collection Report', icon: '💰' },
                { id: 'operators', label: 'Operator Performance', icon: '👥' },
                { id: 'shifts', label: 'Shift Reports', icon: '🕐' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 sm:px-6 py-4 text-xs sm:text-sm font-medium border-b-2 transition whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Filters */}
        {(activeTab === 'collection' || activeTab === 'shifts') && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={filters.start_date}
                  onChange={e => setFilters({...filters, start_date: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={filters.end_date}
                  onChange={e => setFilters({...filters, end_date: e.target.value})}
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={loadData}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading reports...</p>
          </div>
        ) : (
          <>
            {/* Collection Report */}
            {activeTab === 'collection' && collectionData && (
              <div className="space-y-6">
                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="text-sm font-medium text-gray-600 mb-2">Total Tickets</div>
                    <div className="text-3xl font-bold text-gray-900">{collectionData.summary.total_tickets}</div>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="text-sm font-medium text-gray-600 mb-2">Total Revenue</div>
                    <div className="text-3xl font-bold text-green-600">₹{collectionData.summary.total_amount.toLocaleString('en-IN')}</div>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="text-sm font-medium text-gray-600 mb-2">Avg per Ticket</div>
                    <div className="text-3xl font-bold text-blue-600">₹{collectionData.summary.avg_per_ticket}</div>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <button
                      onClick={exportCollectionCSV}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition"
                    >
                      📥 Export CSV
                    </button>
                  </div>
                </div>

                {/* By Operator */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Collection by Operator</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Operator</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tickets</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {collectionData.by_operator.length > 0 ? (
                          collectionData.by_operator.map((item, idx) => (
                            <tr key={idx} className="hover:bg-gray-50">
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.operator}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.tickets}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">₹{item.amount.toLocaleString('en-IN')}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="3" className="px-6 py-8 text-center text-gray-500">No data available</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* By Date */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Collection by Date</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tickets</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {collectionData.by_date.length > 0 ? (
                          collectionData.by_date.map((item, idx) => (
                            <tr key={idx} className="hover:bg-gray-50">
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {new Date(item.date).toLocaleDateString()}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.tickets}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">₹{item.amount.toLocaleString('en-IN')}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="3" className="px-6 py-8 text-center text-gray-500">No data available</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* By Vehicle Type */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Collection by Vehicle Type</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vehicle Type</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tickets</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {collectionData.by_vehicle_type.length > 0 ? (
                          collectionData.by_vehicle_type.map((item, idx) => (
                            <tr key={idx} className="hover:bg-gray-50">
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 uppercase">{item.vehicle_type}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.tickets}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">₹{item.amount.toLocaleString('en-IN')}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="3" className="px-6 py-8 text-center text-gray-500">No data available</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Operators Report */}
            {activeTab === 'operators' && (
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Operator Performance</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Operator</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Tickets</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Revenue</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avg per Ticket</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {operatorsData.length > 0 ? (
                        operatorsData.map(op => (
                          <tr key={op.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{op.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{op.email}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{op.tickets_count || 0}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                              ₹{(op.tickets_sum_charge || 0).toLocaleString('en-IN')}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {op.tickets_count > 0 ? `₹${Math.round((op.tickets_sum_charge || 0) / op.tickets_count)}` : '₹0'}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="px-6 py-8 text-center text-gray-500">No operators found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Shifts Report */}
            {activeTab === 'shifts' && shiftsData && (
              <div className="space-y-6">
                {/* Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="text-sm font-medium text-gray-600 mb-2">Total Shifts</div>
                    <div className="text-3xl font-bold text-gray-900">{shiftsData.summary.total_shifts}</div>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="text-sm font-medium text-gray-600 mb-2">Total Amount</div>
                    <div className="text-3xl font-bold text-green-600">₹{shiftsData.summary.total_amount.toLocaleString('en-IN')}</div>
                  </div>
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="text-sm font-medium text-gray-600 mb-2">Avg per Shift</div>
                    <div className="text-3xl font-bold text-blue-600">₹{shiftsData.summary.avg_per_shift}</div>
                  </div>
                </div>

                {/* Shifts Table */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Shift Details</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Operator</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Start Time</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">End Time</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {shiftsData.shifts.length > 0 ? (
                          shiftsData.shifts.map(shift => (
                            <tr key={shift.id} className="hover:bg-gray-50">
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{shift.operator?.name || '-'}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(shift.start_time).toLocaleString()}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {shift.end_time ? new Date(shift.end_time).toLocaleString() : <span className="text-orange-600">Active</span>}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                  shift.end_time ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                                }`}>
                                  {shift.end_time ? 'Closed' : 'Open'}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">₹{shift.total_amount.toLocaleString('en-IN')}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="5" className="px-6 py-8 text-center text-gray-500">No shifts found</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
