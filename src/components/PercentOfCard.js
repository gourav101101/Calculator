import React, { useState } from 'react'
import { percentOf } from './percentageUtils'

export default function PercentOfCard() {
  const [pct, setPct] = useState('')
  const [num, setNum] = useState('')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')

  const calculate = () => {
    setErr('')
    const r = percentOf(pct, num)
    if (!r.ok) { setErr(r.error); setResult(''); return }
    setResult(String(r.value))
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Percentage Calculator</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">What is %</label>
          <input value={pct} onChange={e => setPct(e.target.value)} onKeyDown={e => e.key === 'Enter' && calculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="percent" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Of</label>
          <input value={num} onChange={e => setNum(e.target.value)} onKeyDown={e => e.key === 'Enter' && calculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="number" />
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
