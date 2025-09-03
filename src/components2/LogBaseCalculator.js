import React, { useState } from 'react'

export default function LogBaseCalculator() {
  const [value, setValue] = useState('')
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
    if (value === '') { setErr('Enter a number (x)'); return }
    if (logValue === '') { setErr('Enter log_b(x) value (y)'); return }
    const x = Number(value)
    const y = Number(logValue)
    if (Number.isNaN(x) || Number.isNaN(y)) { setErr('Invalid number'); return }
    if (x <= 0) { setErr('Value x must be > 0'); return }
    // handle special y cases
    if (y === 0) {
      if (x === 1) { setResult('Any b > 0 and b != 1'); return }
      setErr('log value y cannot be 0 for x != 1'); return
    }
    // compute b = x^(1/y)
    const b = Math.pow(x, 1 / y)
    setResult(formatNumber(b))
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Log Base Calculator</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Value (x)</label>
          <input value={value} onChange={e => setValue(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Enter x (x &gt; 0)" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">log_b(x) (y)</label>
          <input value={logValue} onChange={e => setLogValue(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Enter y = log_b(x)" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Result base b</label>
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
