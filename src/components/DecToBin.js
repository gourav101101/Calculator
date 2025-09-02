import React, { useState } from 'react'

export default function DecToBin() {
  const [v, setV] = useState('')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')
  const conv = () => {
    if (v === '') return ''
    if (!/^[-+]?[0-9]+(\.[0-9]+)?$/.test(v)) return 'Invalid decimal'
    const n = Number(v)
    if (!isFinite(n)) return 'Invalid input'
    let x = Math.trunc(n)
    return x.toString(2)
  }
  const calculate = () => {
    setErr('')
    if (v === '') { setResult(''); return }
    const res = conv()
    if (res === 'Invalid decimal' || res === 'Invalid input') { setErr(res); setResult(''); return }
    setResult(res)
  }
  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Decimal to Binary</div>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-center">
          <input value={v} onChange={e => setV(e.target.value)} onKeyDown={e => e.key === 'Enter' && calculate()} className="w-32 border rounded px-2 py-1 text-center" placeholder="decimal" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Binary</label>
          <input type="text" value={result} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
          {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
        </div>

        <button onClick={calculate} className="w-full bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition">Calculate</button>
      </div>
    </div>
  )
}
