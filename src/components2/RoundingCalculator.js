import React, { useState } from 'react'

export default function RoundingCalculator() {
  const [value, setValue] = useState('')
  const [exp, setExp] = useState('0')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')

  const options = [
    { label: 'Tenths (1)', value: '-1' },
    { label: 'Hundredths (2)', value: '-2' },
    { label: 'Thousandths (3)', value: '-3' },
    { label: 'Ten Thousandths (4)', value: '-4' },
    { label: 'Hundred Thousandths (5)', value: '-5' },
    { label: 'Millionths (6)', value: '-6' },
    { label: 'Ones (0)', value: '0' },
    { label: 'Tens (-1)', value: '1' },
    { label: 'Hundreds (-2)', value: '2' },
    { label: 'Thousands (-3)', value: '3' },
    { label: 'Millions (-6)', value: '6' }
  ]

  const handleCalculate = () => {
    setErr('')
    setResult('')
    if (value === '') { setErr('Enter a number'); return }
    const n = Number(value)
    if (Number.isNaN(n) || !isFinite(n)) { setErr('Invalid number'); return }
    const e = Number(exp)
    const factor = Math.pow(10, e)

    // Round to nearest factor
    const rounded = Math.round(n / factor) * factor

    // Determine number of decimal places to display
    const decimals = Math.max(0, -e)
    const out = decimals > 0 ? rounded.toFixed(decimals) : String(Math.round(rounded))

    setResult(out)
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Rounding Calculator</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Number</label>
          <input value={value} onChange={e => setValue(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="Enter number" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Precision</label>
          <select value={exp} onChange={e => setExp(e.target.value)} className="w-full border rounded px-3 py-2">
            {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Result</label>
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
