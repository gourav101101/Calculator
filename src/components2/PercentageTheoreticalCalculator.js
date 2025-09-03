import React, { useState } from 'react'

export default function PercentageTheoreticalCalculator() {
  const [percent, setPercent] = useState('')
  const [experimental, setExperimental] = useState('')
  const [theoPlus, setTheoPlus] = useState('')
  const [theoMinus, setTheoMinus] = useState('')
  const [err, setErr] = useState('')

  const formatNumber = (num) => {
    if (!Number.isFinite(num)) return String(num)
    return num.toFixed(4)
  }

  const handleCalculate = () => {
    setErr('')
    setTheoPlus('')
    setTheoMinus('')
    if (percent === '') { setErr('Enter percentage error (p)'); return }
    if (experimental === '') { setErr('Enter experimental value (E)'); return }
    const p = Number(percent)
    const E = Number(experimental)
    if (Number.isNaN(p) || Number.isNaN(E)) { setErr('Invalid number'); return }
    const r = Math.abs(p) / 100
    // Solve for T: E = T (1 ± r) => T = E / (1 ± r)
    if (r === 1) {
      setErr('Percentage error 100% leads to division by zero')
      return
    }
    const T_plus = E / (1 + r)
    const T_minus = E / (1 - r)
    setTheoPlus(formatNumber(T_plus))
    setTheoMinus(formatNumber(T_minus))
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Percentage Theoretical Value Calculator</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Percentage Error (p)</label>
          <input value={percent} onChange={e => setPercent(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="percent (e.g. 5 for 5%)" />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Experimental value (E)</label>
          <input value={experimental} onChange={e => setExperimental(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="experimental value" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Theoretical value (T) candidates</label>
          <input type="text" value={theoPlus} readOnly className="w-full border rounded px-3 py-2 bg-gray-100 mb-2" placeholder="T = E / (1 + r)" />
          <input type="text" value={theoMinus} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" placeholder="T = E / (1 - r)" />
          {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
        </div>

        <button onClick={handleCalculate} className="w-full flex justify-center items-center bg-red-500 text-white py-2 rounded-full mt-2 hover:bg-red-600 transition">Calculate</button>
      </div>
    </div>
  )
}

