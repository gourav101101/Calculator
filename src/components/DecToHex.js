import React, { useState } from 'react'

export default function DecToHex() {
  const [v, setV] = useState('')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')
  function conv() {
    if (v === '') return ''
    if (!/^[-+]?[0-9]+(\.[0-9]+)?$/.test(v)) return 'Invalid decimal'
    const n = Number(v)
    if (!isFinite(n)) return 'Invalid input'
    const x = Math.trunc(n)
    return x.toString(16).toUpperCase()
  }
  const calculate = () => {
    setErr('')
    if (v === '') { setResult(''); return }
    const res = conv()
    if (res === 'Invalid decimal' || res === 'Invalid input') { setErr(res); setResult(''); return }
    setResult(res)
  }
  return (
    <div className="bg-white w-96 rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Decimal to Hex</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Decimal</label>
          <input value={v} onChange={e => setV(e.target.value)} onKeyDown={e => e.key === 'Enter' && calculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="decimal" />
          {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Hex</label>
          <input type="text" value={result} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
        </div>
        <button onClick={calculate} className="w-full flex justify-center items-center bg-red-500 text-white py-2 rounded-full mt-4 hover:bg-red-600 transition">Calculate</button>
      </div>
    </div>
  )
}

