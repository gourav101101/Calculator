import React, { useState } from 'react'

export default function ExponentCalculator() {
  const [base, setBase] = useState('')
  const [exp, setExp] = useState('')
  const [result, setResult] = useState('')
  const [errBase, setErrBase] = useState('')
  const [errExp, setErrExp] = useState('')
  const compute = () => {
    const b = Number(base)
    const e = Number(exp)
    if (!isFinite(b) || !isFinite(e)) return 'Invalid input'
    return String(Math.pow(b, e))
  }
  const calculate = () => {
    setErrBase('')
    setErrExp('')
    let valid = true
    if (base === '' || !/^[-+]?[0-9]+(\.[0-9]+)?$/.test(base)) { setErrBase('Invalid base'); valid = false }
    if (exp === '' || !/^[-+]?[0-9]+(\.[0-9]+)?$/.test(exp)) { setErrExp('Invalid exponent'); valid = false }
    if (!valid) { setResult(''); return }
    setResult(compute())
  }
  return (
    <div className="bg-white w-96 rounded-lg shadow-lg ">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Exponent Calculator</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Base</label>
          <input value={base} onChange={e => setBase(e.target.value)} onKeyDown={e => e.key === 'Enter' && calculate()} className={`w-full border rounded px-3 py-2 ${errBase ? 'border-red-500' : ''}`} placeholder="base" />
          {errBase && <div className="text-red-600 text-sm mt-1">{errBase}</div>}
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Exponent</label>
          <input value={exp} onChange={e => setExp(e.target.value)} onKeyDown={e => e.key === 'Enter' && calculate()} className={`w-full border rounded px-3 py-2 ${errExp ? 'border-red-500' : ''}`} placeholder="exponent" />
          {errExp && <div className="text-red-600 text-sm mt-1">{errExp}</div>}
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Result</label>
          <input type="text" value={result} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
        </div>

        <button onClick={calculate} className="w-full bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition">Calculate</button>
      </div>
    </div>
  )
}
