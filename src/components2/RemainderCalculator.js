 import React, { useState } from 'react'

export default function RemainderCalculator() {
  const [dividend, setDividend] = useState('')
  const [divisor, setDivisor] = useState('')
  const [quotient, setQuotient] = useState('')
  const [remainder, setRemainder] = useState('')
  const [err, setErr] = useState('')

  const format = (num) => {
    if (!Number.isFinite(num)) return String(num)
    return Number.isInteger(num) ? String(num) : num.toFixed(4)
  }

  const handleCalculate = () => {
    setErr('')
    setQuotient('')
    setRemainder('')

    if (dividend === '') { setErr('Enter dividend'); return }
    if (divisor === '') { setErr('Enter divisor'); return }

    const a = Number(dividend)
    const b = Number(divisor)
    if (!isFinite(a) || !isFinite(b)) { setErr('Invalid number'); return }
    if (b === 0) { setErr('Divisor cannot be 0'); return }

    // Use truncating integer quotient (toward zero) and compute remainder
    const q = Math.trunc(a / b)
    const r = a - q * b

    setQuotient(format(q))
    setRemainder(format(r))
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Remainder Calculator</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Dividend</label>
          <input value={dividend} onChange={e => setDividend(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="Dividend" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Divisor</label>
          <input value={divisor} onChange={e => setDivisor(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="Divisor" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Quotient</label>
          <input type="text" value={quotient} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Remainder</label>
          <input type="text" value={remainder} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
          {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
        </div>

        <div>
          <button onClick={handleCalculate} className="w-full bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition">Calculate</button>
        </div>
      </div>
    </div>
  )
}

