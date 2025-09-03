import React, { useState } from 'react'

export default function SignificantFiguresCalculator() {
  const [expr, setExpr] = useState('')
  const [sig, setSig] = useState(3)
  const [result, setResult] = useState('')
  const [err, setErr] = useState('')

  const evalExpression = (s) => {
    try {
      // evaluate simple arithmetic expressions
      // eslint-disable-next-line no-new-func
      const v = Function('"use strict"; return (' + s + ')')()
      return v
    } catch (e) {
      return NaN
    }
  }

  const roundToSig = (x, digits) => {
    if (!isFinite(x)) return NaN
    if (x === 0) return 0
    const sign = Math.sign(x)
    const abs = Math.abs(x)
    const magnitude = Math.floor(Math.log10(abs))
    const scale = Math.pow(10, digits - 1 - magnitude)
    const rounded = Math.round(abs * scale) / scale
    return sign * rounded
  }

  const formatDecimal = (x, digits) => {
    if (!isFinite(x)) return String(x)
    if (x === 0) return '0'
    const abs = Math.abs(x)
    const mag = Math.floor(Math.log10(abs))
    const decimals = Math.max(0, digits - 1 - mag)
    // toFixed may produce trailing zeros which is acceptable for decimal notation
    return x.toFixed(decimals)
  }

  const handleCalculate = () => {
    setErr('')
    setResult('')
    if (expr === '') { setErr('Enter a number or expression'); return }
    const val = evalExpression(expr)
    if (typeof val !== 'number' || Number.isNaN(val) || !isFinite(val)) { setErr('Invalid expression/result'); return }
    const d = Number(sig)
    if (!Number.isInteger(d) || d <= 0) { setErr('Significant figures must be a positive integer'); return }
    const rounded = roundToSig(val, d)
    if (Number.isNaN(rounded)) { setErr('Result is not finite'); return }
    const out = formatDecimal(rounded, d)
    setResult(out)
  }

  return (
    // outer responsive container: full width on small, constrained and centered on md+
    <div className="w-full md:max-w-3xl mx-auto">
      <div className="bg-white w-full rounded-lg shadow-lg">
        <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Rounding Significant Figures Calculator</div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-gray-700 mb-1">Number or Expression</label>
            <input value={expr} onChange={e => setExpr(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="e.g. 123.456 or (1/3)*2" />
          </div>

          {/* normal stacked UI for Round to ___ Significant Figures */}
          <div>
            <label className="block text-gray-700 mb-1">Round to</label>
            <input type="number" min="1" value={sig} onChange={e => setSig(Number(e.target.value))} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} />
            <div className="text-gray-700 text-sm mt-1">Significant Figures</div>
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Result (decimal notation)</label>
            <input type="text" value={result} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
            {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
          </div>

          <div>
            <button onClick={handleCalculate} className="w-full bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition">Calculate</button>
          </div>
        </div>
      </div>
    </div>
  )
}
