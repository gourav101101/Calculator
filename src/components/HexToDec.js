import React, { useState } from 'react'

export default function HexToDec() {
  const [v, setV] = useState('')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')
  function isHex(s) { return typeof s === 'string' && /^[0-9a-fA-F]+$/.test(s) }
  function conv() {
    if (!v) return ''
    if (!isHex(v)) return 'Not a hex number'
    const n = parseInt(v, 16)
    if (isNaN(n)) return 'Invalid input'
    return String(n)
  }
  const calculate = () => {
    setErr('')
    if (!v) { setResult(''); return }
    if (!isHex(v)) { setErr('Not a hex number'); setResult(''); return }
    setResult(conv())
  }
  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Hex to Decimal</div>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-center">
          <input value={v} onChange={e => setV(e.target.value)} onKeyDown={e => e.key === 'Enter' && calculate()} className="w-32 border rounded px-2 py-1 text-center" placeholder="hex" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Decimal</label>
          <input type="text" value={result} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
          {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
        </div>

        <button onClick={calculate} className="w-full bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition">Calculate</button>
      </div>
    </div>
  )
}
