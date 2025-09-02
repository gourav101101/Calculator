import React, { useState } from 'react'

export default function SimpleBinaryCalculator() {
  const [x, setX] = useState('')
  const [y, setY] = useState('')
  const [op, setOp] = useState('+')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')

  const isBinary = s => typeof s === 'string' && /^[01]+$/.test(s)
  function compute() {
    let a = x ? parseInt(x, 2) : 0
    let b = y ? parseInt(y, 2) : 0
    if (isNaN(a) || isNaN(b)) return 'Invalid input'
    let r = 0
    if (op === '+') r = a + b
    if (op === '-') r = a - b
    if (op === '*') r = a * b
    if (op === '/') {
      if (b === 0) return 'NaN'
      r = Math.floor(a / b)
    }
    return r.toString(2) + ' (' + r + ')'
  }

  const handleCalculate = () => {
    setErr('')
    if (x && !isBinary(x)) { setErr('Not a binary number'); setResult(''); return }
    if (y && !isBinary(y)) { setErr('Not a binary number'); setResult(''); return }
    setResult(compute())
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Binary Calculator</div>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="flex flex-col items-center">
            <input value={x} onChange={e => setX(e.target.value)} inputMode="numeric" className="w-32 border rounded px-2 py-1 text-center" placeholder="First (binary)" />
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
            <input value={y} onChange={e => setY(e.target.value)} inputMode="numeric" className="w-32 border rounded px-2 py-1 text-center" placeholder="Second (binary)" />
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Result</label>
          <input type="text" value={result} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
          {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
        </div>

        <button onClick={handleCalculate} className="w-full bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition">Calculate</button>
      </div>
    </div>
  )
}
