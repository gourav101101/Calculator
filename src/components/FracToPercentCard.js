import React, { useState } from 'react'
import { gcd } from './FractionUtils'

export default function FracToPercentCard() {
  const [n, setN] = useState('')
  const [d, setD] = useState('')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')
  const calc = () => {
    const nn = Number(n)
    const dd = Number(d)
    if (!isFinite(nn) || !isFinite(dd) || dd === 0) return { frac: 'Invalid input', dec: 'Invalid input', pct: 'Invalid input' }
    const g = gcd(nn, dd)
    const num = nn / g
    const den = dd / g
    const dec = nn / dd
    const pct = (dec * 100) + '%'
    return { frac: num + '/' + den, dec: dec, pct: pct }
  }
  const handleCalculate = () => { setErr(''); const r = calc(); if (r.frac === 'Invalid input') { setErr('Invalid input or denominator zero'); setResult(''); return } setResult(r.frac + ' (' + r.pct + ')') }
  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Fraction to Percent</div>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="flex flex-col items-center">
            <input value={n} onChange={e => setN(e.target.value)} inputMode="numeric" className="w-12 border rounded px-2 py-1 text-center" placeholder="Numerator" />
            <hr className="w-full border-black my-1" />
            <input value={d} onChange={e => setD(e.target.value)} inputMode="numeric" className="w-12 border rounded px-2 py-1 text-center" placeholder="Denominator" />
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Result</label>
          <input type="text" value={result} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
          {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
        </div>

        <button onClick={handleCalculate} className="w-full flex justify-center items-center bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition">Calculate</button>
      </div>
    </div>
  )
}
