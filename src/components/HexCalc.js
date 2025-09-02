import React, { useState } from 'react'

export default function HexCalc() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [op, setOp] = useState('+')
  const [result, setResult] = useState('')
  const [errA, setErrA] = useState('')
  const [errB, setErrB] = useState('')

  function isHex(s) { return typeof s === 'string' && /^[0-9a-fA-F]+$/.test(s) }
  function parseHex(s) { const n = parseInt(s, 16); return isNaN(n) ? NaN : n }

  function compute() {
    const A = parseHex(a)
    const B = parseHex(b)
    if (!isFinite(A) || !isFinite(B)) return 'Invalid input'
    let r = 0
    if (op === '+') r = A + B
    if (op === '-') r = A - B
    if (op === '*') r = A * B
    if (op === '/') {
      if (B === 0) return 'NaN'
      r = Math.floor(A / B)
    }
    return r.toString(16).toUpperCase()
  }

  const handleCalculate = () => {
    setErrA('')
    setErrB('')
    let valid = true
    if (a && !isHex(a)) { setErrA('Not a hex number'); valid = false }
    if (b && !isHex(b)) { setErrB('Not a hex number'); valid = false }
    if (!valid) { setResult(''); return }
    setResult(compute())
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Hex Calculator</div>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="flex flex-col items-center">
            <input value={a} onChange={e => setA(e.target.value)} inputMode="text" className="w-32 border rounded px-2 py-1 text-center" placeholder="First (hex)" />
            {errA && <div className="text-red-600 text-sm mt-1">{errA}</div>}
          </div>

          <div>
            <select value={op} onChange={e => setOp(e.target.value)} className="border rounded px-3 py-2">
              <option value="+">+</option>
              <option value="-">-</option>
              <option value="*">*</option>
              <option value="/">/</option>
            </select>
          </div>

          <div className="flex flex-col items-center">
            <input value={b} onChange={e => setB(e.target.value)} inputMode="text" className="w-32 border rounded px-2 py-1 text-center" placeholder="Second (hex)" />
            {errB && <div className="text-red-600 text-sm mt-1">{errB}</div>}
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Result</label>
          <input type="text" value={result} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
        </div>

        <button onClick={handleCalculate} className="w-full bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition">Calculate</button>
      </div>
    </div>
  )
}
