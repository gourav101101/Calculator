import React, { useState } from 'react'

export default function LogBase2ArgumentCalculator() {
  const [logValue, setLogValue] = useState('')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')

  // format number: round to 4 decimal places, but strip unnecessary trailing zeros and dot
  const formatNumber = (num) => {
    if (!Number.isFinite(num)) return String(num)
    return (+num.toFixed(4)).toString()
  }

  const handleCalculate = () => {
    setErr('')
    setResult('')
    if (logValue === '') { setErr('Enter log2(x) value'); return }
    const n = Number(logValue)
    if (Number.isNaN(n)) { setErr('Invalid number'); return }
    const r = Math.pow(2, n)
    setResult(formatNumber(r))
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Log Base 2 Argument Calculator</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">log2(x)</label>
          <input value={logValue} onChange={e => setLogValue(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Enter log2(x)" />
        </div>

        <div>
          {/* Use plain text for the formula to avoid JSX interpreting braces */}
          <label className="block text-gray-700 mb-1">Result x = 2^(log2(x))</label>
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
