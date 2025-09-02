import React, { useState } from 'react'
import { gcd } from './FractionUtils'

export default function SimplifyMixedCard() {
  const [w, setW] = useState('')
  const [n, setN] = useState('')
  const [d, setD] = useState('')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')

  // format decimal to at most 2 decimal places and trim trailing zeros
  function formatDecimal(value) {
    const n = Number(value)
    if (!isFinite(n)) return String(value)
    return parseFloat(n.toFixed(2)).toString()
  }

  const calc = () => {
    const W = Number(w)
    const N = Number(n)
    const D = Number(d)
    if (!isFinite(W) || !isFinite(N) || !isFinite(D) || D === 0) return { frac: 'Invalid input', dec: 'Invalid input' }
    const imp = W * D + N
    const g = gcd(imp, D)
    const num = imp / g
    const den = D / g
    return { frac: num + '/' + den, dec: (num / den) }
  }

  const handleCalculate = () => {
    setErr('')
    if (d !== '' && Number(d) === 0) { setErr('Denominator cannot be zero'); setResult(''); return }
    const r = calc()
    if (r.frac === 'Invalid input') { setErr('Invalid input'); setResult(''); return }
    const dec = formatDecimal(r.dec)
    setResult(r.frac + ' (' + dec + ')')
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg mb-4">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Simplify Mixed Number</div>
      <div className="p-6 space-y-4">
        <div className="flex flex-col items-center sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="flex items-center space-x-2">
            <div className="flex flex-col justify-center">
              <input
                value={w}
                onChange={e => setW(e.target.value)}
                className="w-20 border rounded px-2 py-1 text-center"
                placeholder="W"
              />
            </div>
            <div className="flex flex-col items-center w-20">
              <input
                value={n}
                onChange={e => setN(e.target.value)}
                className="w-full border rounded px-2 py-1 text-center"
                placeholder="N"
              />
              <div className="w-full border-t-2 border-black my-1" />
              <input
                value={d}
                onChange={e => setD(e.target.value)}
                className="w-full border rounded px-2 py-1 text-center"
                placeholder="D"
              />
            </div>
          </div>


          <div className="sm:ml-4 flex-1 min-w-0">
            <label className="block text-gray-700 mb-1">Result</label>
            <input type="text" value={result} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
            {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
          </div>
        </div>

        <button onClick={handleCalculate} className="w-full bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition">Calculate</button>
      </div>
    </div>
  )
}
