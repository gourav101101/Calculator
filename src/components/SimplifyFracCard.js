import React, { useState } from 'react'
import { gcd } from './FractionUtils'

export default function SimplifyFracCard() {
  const [lN, setLN] = useState('')
  const [lD, setLD] = useState('')
  const [op, setOp] = useState('+')
  const [rN, setRN] = useState('')
  const [rD, setRD] = useState('')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')

  function safeNum(s) { const v = Number(s); return isFinite(v) ? v : NaN }

  function calc() {
    const aN = safeNum(lN)
    const aD = safeNum(lD)
    const bN = safeNum(rN)
    const bD = safeNum(rD)
    if (!isFinite(aN) || !isFinite(aD) || !isFinite(bN) || !isFinite(bD) || aD === 0 || bD === 0) return { frac: 'Invalid input', dec: 'Invalid input' }
    let num = 0, den = 1
    if (op === '+') {
      num = aN * bD + bN * aD
      den = aD * bD
    } else if (op === '-') {
      num = aN * bD - bN * aD
      den = aD * bD
    } else if (op === '*') {
      num = aN * bN
      den = aD * bD
    } else if (op === '/') {
      if (bN === 0) return { frac: 'NaN', dec: 'NaN' }
      num = aN * bD
      den = aD * bN
    }
    const g = gcd(Math.abs(num), Math.abs(den))
    if (!g || den === 0) return { frac: 'Invalid input', dec: 'Invalid input' }
    num = Math.trunc(num / g)
    den = Math.trunc(den / g)
    if (den < 0) { num = -num; den = -den }
    const dec = den === 0 ? 'Invalid' : (num / den)
    return { frac: num + '/' + den, dec }
  }

  const handleCalculate = () => { setErr(''); const r = calc(); if (r.frac === 'Invalid input') { setErr('Invalid input or denominator zero'); setResult(''); return } setResult(r.frac + ' (' + r.dec + ')') }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Simplify Fraction (a/b op c/d)</div>
      <div className="p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:gap-4 items-start">
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-center">
              <input value={lN} onChange={e => setLN(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} inputMode="numeric" className="w-12 border rounded px-2 py-1 text-center" placeholder="a" />
              <hr className="w-full border-black my-1" />
              <input value={lD} onChange={e => setLD(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} inputMode="numeric" className="w-12 border rounded px-2 py-1 text-center" placeholder="b" />
            </div>

            <div className="flex items-center">
              <select value={op} onChange={e => setOp(e.target.value)} className="border rounded px-3 py-2">
                <option value="+">+</option>
                <option value="-">-</option>
                <option value="*">*</option>
                <option value="/">/</option>
              </select>
            </div>

            <div className="flex flex-col items-center">
              <input value={rN} onChange={e => setRN(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} inputMode="numeric" className="w-12 border rounded px-2 py-1 text-center" placeholder="c" />
              <hr className="w-full border-black my-1" />
              <input value={rD} onChange={e => setRD(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} inputMode="numeric" className="w-12 border rounded px-2 py-1 text-center" placeholder="d" />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Result</label>
          <input type="text" value={result} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
          {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
        </div>

        <button onClick={handleCalculate} className="w-full flex justify-center items-center bg-red-500 text-white py-2 rounded-full mt-4 hover:bg-red-600 transition">Calculate</button>
      </div>
    </div>
  )
}
