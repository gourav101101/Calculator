import React, { useState } from 'react'

export default function PercentageErrorCalculator() {
  const [experimental, setExperimental] = useState('')
  const [theoretical, setTheoretical] = useState('')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')

  const formatNumber = (num) => {
    if (!Number.isFinite(num)) return String(num)
    return num.toFixed(4)
  }

  const handleCalculate = () => {
    setErr('')
    setResult('')
    if (experimental === '') { setErr('Enter experimental value'); return }
    if (theoretical === '') { setErr('Enter theoretical value'); return }
    const e = Number(experimental)
    const t = Number(theoretical)
    if (Number.isNaN(e) || Number.isNaN(t)) { setErr('Invalid number'); return }
    if (t === 0) { setErr('Theoretical value cannot be 0'); return }
    const p = (Math.abs(e - t) / Math.abs(t)) * 100
    setResult(formatNumber(p) + '%')
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Percentage Error Calculator</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Experimental value</label>
          <input value={experimental} onChange={e => setExperimental(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="experimental value" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Theoretical value</label>
          <input value={theoretical} onChange={e => setTheoretical(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="theoretical value" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Percentage Error</label>
          <input type="text" value={result} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
          {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
        </div>

        <div>
          <button onClick={handleCalculate} className="w-full bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition">Calculate</button>
        </div>
      </div>
    </div>
  )
}

