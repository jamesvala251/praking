import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../lib/api'

export default function Settings() {
  const [model, setModel] = useState({ 
    gstin: '', 
    company_name: '', 
    header_text: '', 
    footer_text: '' 
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const nav = useNavigate()

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/settings')
      if (data) {
        setModel({
          gstin: data.gstin || '',
          company_name: data.company_name || '',
          header_text: data.header_text || '',
          footer_text: data.footer_text || '',
        })
      }
    } catch (e) {
      console.error('Failed to load settings', e)
    } finally {
      setLoading(false)
    }
  }

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')
    try {
      await api.put('/settings', model)
      setMessage('Settings saved successfully!')
      setTimeout(() => setMessage(''), 3000)
    } catch (e) {
      setMessage('Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading settings...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">System Settings</h1>
            <p className="text-sm sm:text-base text-gray-600">Configure company information and receipt settings</p>
          </div>
          <button
            onClick={() => nav('/admin')}
            className="w-full sm:w-auto px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
          >
            ← Back
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          {message && (
            <div className={`mb-6 px-4 py-3 rounded-lg text-sm ${
              message.includes('success') 
                ? 'bg-green-50 border border-green-200 text-green-700' 
                : 'bg-red-50 border border-red-200 text-red-700'
            }`}>
              {message}
            </div>
          )}

          <form onSubmit={save} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., MADHAV ENTERPRISE"
                value={model.company_name}
                onChange={e => setModel({...model, company_name: e.target.value})}
              />
              <p className="mt-1 text-xs text-gray-500">This will appear on receipts</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                GSTIN
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent uppercase"
                placeholder="e.g., 24ABOFM7256K12P"
                value={model.gstin}
                onChange={e => setModel({...model, gstin: e.target.value.toUpperCase()})}
                maxLength={15}
              />
              <p className="mt-1 text-xs text-gray-500">15-character GST identification number</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Header Text
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., RAJKOT RAILWAY JUNCTION PARKING"
                value={model.header_text}
                onChange={e => setModel({...model, header_text: e.target.value})}
              />
              <p className="mt-1 text-xs text-gray-500">Main header text on receipts</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Footer Text
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., HAVE A NICE JOURNEY"
                value={model.footer_text}
                onChange={e => setModel({...model, footer_text: e.target.value})}
              />
              <p className="mt-1 text-xs text-gray-500">Footer message on receipts</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition disabled:opacity-50 shadow-lg hover:shadow-xl"
              >
                {saving ? 'Saving...' : 'Save Settings'}
              </button>
              <button
                type="button"
                onClick={() => nav('/admin')}
                className="w-full sm:w-auto px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-sm font-semibold text-blue-900 mb-2">💡 Settings Information</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Company Name and GSTIN appear at the bottom of receipts</li>
            <li>• Header Text appears at the top of receipts</li>
            <li>• Footer Text appears at the bottom of receipts</li>
            <li>• Changes take effect immediately after saving</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
