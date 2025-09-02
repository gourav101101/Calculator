import React, { useState } from 'react'
import { gcd } from './FractionUtils'

export default function DecToFracCard() {
  const [dec, setDec] = useState('')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')
  const calc = () => {
    const x = Number(dec)
    if (!isFinite(x)) return { frac: 'Invalid input', dec: 'Invalid input' }
    const sign = x < 0 ? -1 : 1
    const a = Math.abs(x)
    const s = a.toString()
    if (s.indexOf('.') === -1) return { frac: (sign * a) + '/1', dec: x }
    const decimals = s.split('.')[1].length
    const denom = Math.pow(10, decimals)
    const num = Math.round(a * denom) * sign
    const g = gcd(num, denom)
    return { frac: (num / g) + '/' + (denom / g), dec: x }
  }
  const handleCalculate = () => { setErr(''); const r = calc(); if (r.frac === 'Invalid input') { setErr('Invalid input'); setResult(''); return } setResult(r.frac + ' (' + r.dec + ')') }
  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Decimal to Fraction</div>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-center">
          <input value={dec} onChange={e => setDec(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} className="w-32 border rounded px-2 py-1 text-center" placeholder="decimal" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Fraction</label>
          <input type="text" value={result} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
          {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
        </div>

        <button onClick={handleCalculate} className="w-full flex justify-center items-center bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition">Calculate</button>
      </div>
    </div>
  )
}
