import React, { useState } from 'react'

export default function PercentageExperimentalCalculator() {
  const [percent, setPercent] = useState('')
  const [theoretical, setTheoretical] = useState('')
  const [expPlus, setExpPlus] = useState('')
  const [expMinus, setExpMinus] = useState('')
  const [err, setErr] = useState('')

  const formatNumber = (num) => {
    if (!Number.isFinite(num)) return String(num)
    return num.toFixed(4)
  }

  const handleCalculate = () => {
    setErr('')
    setExpPlus('')
    setExpMinus('')
    if (percent === '') { setErr('Enter percentage error (p)'); return }
    if (theoretical === '') { setErr('Enter theoretical value (T)'); return }
    const p = Number(percent)
    const T = Number(theoretical)
    if (Number.isNaN(p) || Number.isNaN(T)) { setErr('Invalid number'); return }
    // p can be negative but percent error is typically non-negative; treat absolute
    const frac = Math.abs(p) / 100
    // E = T * (1 ± frac)
    const ePlus = T * (1 + frac)
    const eMinus = T * (1 - frac)
    setExpPlus(formatNumber(ePlus))
    setExpMinus(formatNumber(eMinus))
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Percentage Experimental Value Calculator</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Percentage Error (p)</label>
          <input value={percent} onChange={e => setPercent(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="percent (e.g. 5 for 5%)" />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Theoretical value (T)</label>
          <input value={theoretical} onChange={e => setTheoretical(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="theoretical value" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Experimental value (+)</label>
          <input type="text" value={expPlus} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Experimental value (-)</label>
          <input type="text" value={expMinus} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
          {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
        </div>

        <button onClick={handleCalculate} className="w-full flex justify-center items-center bg-red-500 text-white py-2 rounded-full mt-2 hover:bg-red-600 transition">Calculate</button>
      </div>
    </div>
  )
}

