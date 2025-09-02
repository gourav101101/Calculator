import React, { useState } from 'react'
import { percentChange } from './percentageUtils'

export default function PercentChangeCard() {
  const [oldVal, setOldVal] = useState('')
  const [newVal, setNewVal] = useState('')
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')
  const [operator, setOperator] = useState('increase') // 'increase' or 'decrease'

  const calculate = () => {
    setErr('')
    const r = percentChange(oldVal, newVal)
    if (!r.ok) { setErr(r.error); setResult(''); return }
    // Respect selected operator: show positive percentage and validate direction
    const val = r.value
    if (operator === 'increase' && val < 0) {
      setErr('For Increase, new value must be greater than or equal to old value')
      setResult('')
      return
    }
    if (operator === 'decrease' && val > 0) {
      setErr('For Decrease, new value must be less than or equal to old value')
      setResult('')
      return
    }
    setResult(String(Math.abs(Number(val).toFixed(2))) + '%')
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Percentage Change Calculator</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Old value</label>
          <input value={oldVal} onChange={e => setOldVal(e.target.value)} onKeyDown={e => e.key === 'Enter' && calculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="old value" />
        </div>

        {/* operator toggle between the inputs */}
        <div>
          <label className="block text-gray-700 mb-1">Operation</label>
          <select value={operator} onChange={e => setOperator(e.target.value)} className="w-full border rounded px-3 py-2">
            <option value="increase">Increase</option>
            <option value="decrease">Decrease</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 mb-1">New value</label>
          <input value={newVal} onChange={e => setNewVal(e.target.value)} onKeyDown={e => e.key === 'Enter' && calculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="new value" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Result</label>
          <input type="text" value={result} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
          {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
        </div>

        <button onClick={calculate} className="w-full flex justify-center items-center bg-red-500 text-white py-2 rounded-full mt-2 hover:bg-red-600 transition">Calculate</button>
      </div>
    </div>
  )
}
