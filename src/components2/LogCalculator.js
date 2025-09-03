import React, { useState } from 'react'

export default function LogCalculator() {
  const [value, setValue] = useState('')
  const [base, setBase] = useState('')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')

  // format number: round to 4 decimal places, always show 4 digits after decimal
  const formatNumber = (num) => {
    if (!Number.isFinite(num)) return String(num)
    return num.toFixed(4)
  }

  const handleCalculate = () => {
    setErr('')
    setResult('')
    if (value === '') { setErr('Enter a number (x)'); return }
    if (base === '') { setErr('Enter base (b)'); return }
    const x = Number(value)
    const b = Number(base)
    if (Number.isNaN(x) || Number.isNaN(b)) { setErr('Invalid number'); return }
    if (x <= 0) { setErr('Value x must be > 0'); return }
    if (b <= 0 || b === 1) { setErr('Base b must be > 0 and != 1'); return }
    const r = Math.log(x) / Math.log(b)
    setResult(formatNumber(r))
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Log Calculator</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Value (x)</label>
          <input value={value} onChange={e => setValue(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Enter x (x &gt; 0)" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Base (b)</label>
          <input value={base} onChange={e => setBase(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="Enter base (b &gt; 0, b != 1)" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Result log_b(x)</label>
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
