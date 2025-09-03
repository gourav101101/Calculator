import React, { useState } from 'react'

export default function ValueGivenPercentCalculator() {
  const [value, setValue] = useState('')
  const [percent, setPercent] = useState('')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')

  const formatNumber = num => {
    if (!Number.isFinite(num)) return String(num)
    // show up to 4 decimal places, but remove unnecessary trailing zeros
    return (+num.toFixed(4)).toString()
  }

  const handleCalculate = () => {
    setErr('')
    setResult('')
    if (value === '') { setErr('Enter value'); return }
    if (percent === '') { setErr('Enter percent (is)'); return }
    const v = Number(value)
    const p = Number(percent)
    if (!isFinite(v) || !isFinite(p)) { setErr('Invalid number'); return }
    if (p === 0) { setErr('Percent cannot be 0'); return }
    // whole = value * 100 / percent
    const whole = (v * 100) / p
    setResult(formatNumber(whole))
  }

  const handleClear = () => {
    setValue('')
    setPercent('')
    setResult('')
    setErr('')
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Value Given Percent Calculator</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Value</label>
          <input value={value} onChange={e => setValue(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="value" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">is (percent %)</label>
          <input value={percent} onChange={e => setPercent(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="percent (e.g. 25)" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">of what?</label>
          <input type="text" value={result} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
          {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
        </div>

        <div className="flex items-center gap-3 mt-2">
          <button onClick={handleCalculate} className="flex-1 flex justify-center items-center bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition">Calculate</button>
          <button onClick={handleClear} title="Clear" aria-label="Clear" className="w-12 h-12 rounded-full border border-red-200 flex items-center justify-center text-red-600 hover:bg-red-50 transition">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M6 6 L18 18 M6 18 L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
