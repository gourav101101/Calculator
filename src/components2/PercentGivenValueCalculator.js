import React, { useState } from 'react'
import { whatPercent } from '../components/percentageUtils'

export default function PercentGivenValueCalculator() {
  const [value, setValue] = useState('')
  const [ofValue, setOfValue] = useState('')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')

  const calculate = () => {
    setErr('')
    const r = whatPercent(value, ofValue)
    if (!r.ok) { setErr(r.error); setResult(''); return }
    setResult(String(r.value) + '%')
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Percent Given Value Calculator</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Value</label>
          <input value={value} onChange={e => setValue(e.target.value)} onKeyDown={e => e.key === 'Enter' && calculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="value" />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">is what percent of</label>
          <input value={ofValue} onChange={e => setOfValue(e.target.value)} onKeyDown={e => e.key === 'Enter' && calculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="of value" />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Result</label>
          <input type="text" value={result} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
          {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
        </div>
        <button onClick={calculate} className="w-full flex justify-center items-center bg-red-500 text-white py-2 rounded-full mt-2 hover:bg-red-600 transition">Calculate</button>
      </div>
    </div>
  )
}

