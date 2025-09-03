import React, { useState } from 'react'

export default function LogArgumentCalculator() {
  const [base, setBase] = useState('')
  const [logValue, setLogValue] = useState('')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')

  const formatNumber = (num) => {
    if (!Number.isFinite(num)) return String(num)
    return (+num.toFixed(4)).toString()
  }

  const handleCalculate = () => {
    setErr('')
    setResult('')
    if (base === '') { setErr('Enter base (b)'); return }
    if (logValue === '') { setErr('Enter log_b(x) value'); return }
    const b = Number(base)
    const n = Number(logValue)
    if (Number.isNaN(b) || Number.isNaN(n)) { setErr('Invalid number'); return }
    if (b <= 0 || b === 1) { setErr('Base b must be > 0 and != 1'); return }
    const r = Math.pow(b, n)
    setResult(formatNumber(r))
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Log Argument Calculator</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Base (b)</label>
          <input value={base} onChange={e => setBase(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Enter base (b &gt; 0, b != 1)" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">log_b(x)</label>
          <input value={logValue} onChange={e => setLogValue(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Enter log_b(x)" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Result x = b^(log_b(x))</label>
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
