/* global BigInt */
import React, { useState } from 'react'

export default function TwosComplementCalculator() {
  const [bits, setBits] = useState(4)
  const [value, setValue] = useState('')
  const [magnitudeBinary, setMagnitudeBinary] = useState('')
  const [twosBinary, setTwosBinary] = useState('')
  const [err, setErr] = useState('')

  const bitsOptions = [4, 8, 12, 16]

  // standard two's-complement range: -2^(b-1) .. 2^(b-1)-1
  const calcRange = b => {
    const min = -(2 ** (b - 1))
    const max = 2 ** (b - 1) - 1
    return { min, max }
  }

  const pad = (s, n) => s.padStart(n, '0')

  const handleCalculate = () => {
    setErr('')
    setMagnitudeBinary('')
    setTwosBinary('')
    if (value === '') { setErr('Enter a decimal value'); return }
    const v = Number(value)
    if (!isFinite(v) || !Number.isInteger(v)) { setErr('Enter an integer decimal value'); return }
    const { min, max } = calcRange(bits)
    if (v < min || v > max) { setErr(`Value out of range (${min} to ${max})`); return }

    const absVal = Math.abs(v)
    const magBin = pad(absVal.toString(2), bits)
    setMagnitudeBinary(magBin)

    // compute unsigned representation masked to 'bits' bits (works for positive and negative)
    const mask = (1n << BigInt(bits)) - 1n
    const unsigned = BigInt(v) & mask
    setTwosBinary(pad(unsigned.toString(2), bits))
  }

  const { min, max } = calcRange(bits)

  return (
    <div className="w-full md:max-w-sm mx-auto">
      <div className="bg-white w-full rounded-lg shadow-lg">
        <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Two's Complement Calculator</div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-gray-700 mb-1">Number of binary digits</label>
            <select value={bits} onChange={e => setBits(Number(e.target.value))} className="w-full border rounded px-3 py-2">
              {bitsOptions.map(b => <option key={b} value={b}>{b} bit</option>)}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Decimal value</label>
            <input value={value} onChange={e => setValue(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCalculate()} type="number" className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder={`Enter integer between ${min} and ${max} (symmetric)`} min={min} max={max} />
            <div className="text-gray-700 text-sm mt-1">Range: {min} to {max}</div>
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Magnitude binary (absolute value)</label>
            <input type="text" value={magnitudeBinary} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Two's complement ({bits}-bit)</label>
            <input type="text" value={twosBinary} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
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
