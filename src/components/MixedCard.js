import React, { useState } from 'react'
import { gcd } from './FractionUtils'

export default function MixedCard() {
  const [lw, setLw] = useState('')
  const [ln, setLn] = useState('')
  const [ld, setLd] = useState('')
  const [op, setOp] = useState('+')
  const [rw, setRw] = useState('')
  const [rn, setRn] = useState('')
  const [rd, setRd] = useState('')
  const [resWhole, setResWhole] = useState('')
  const [resNum, setResNum] = useState('')
  const [resDen, setResDen] = useState('')
  const [resDec, setResDec] = useState('')
  const [err, setErr] = useState('')

  function toImproper(w, n, d) {
    const W = Number(w) || 0
    const N = Number(n) || 0
    const D = Number(d) || 1
    if (!isFinite(W) || !isFinite(N) || !isFinite(D) || D === 0) return null
    const sign = W < 0 ? -1 : 1
    const absWhole = Math.abs(Math.trunc(W))
    const absNum = Math.abs(N)
    let num = absWhole * D + absNum
    num = num * sign
    return { num: num, den: D }
  }

  function simplifyFraction(num, den) {
    if (den === 0) return null
    const g = gcd(Math.abs(num), Math.abs(den))
    num = Math.trunc(num / g)
    den = Math.trunc(den / g)
    if (den < 0) { num = -num; den = -den }
    return { num, den }
  }

  function improperToMixed(num, den) {
    if (!isFinite(num) || !isFinite(den) || den === 0) return { mixed: 'Invalid input', dec: 'Invalid input' }
    const whole = Math.trunc(num / den)
    const rem = Math.abs(num - whole * den)
    if (rem === 0) return { mixed: String(whole), dec: (num / den) }
    return { mixed: String(whole) + ' ' + rem + '/' + den, dec: (num / den) }
  }

  // format decimal to at most 2 decimal places and trim trailing zeros
  function formatDecimal(value) {
    if (value === 'Invalid input' || value === 'NaN' || value === null || value === undefined) return String(value)
    const n = Number(value)
    if (!isFinite(n)) return String(value)
    return parseFloat(n.toFixed(2)).toString()
  }

  function compute() {
    const L = toImproper(lw, ln, ld)
    const R = toImproper(rw, rn, rd)
    if (!L || !R) return { mixed: 'Invalid input', dec: 'Invalid input' }
    let rnumer = 0
    let rden = 1
    if (op === '+') {
      rnumer = L.num * R.den + R.num * L.den
      rden = L.den * R.den
    }
    if (op === '-') {
      rnumer = L.num * R.den - R.num * L.den
      rden = L.den * R.den
    }
    if (op === '*') {
      rnumer = L.num * R.num
      rden = L.den * R.den
    }
    if (op === '/') {
      if (R.num === 0) return { mixed: 'NaN', dec: 'NaN' }
      rnumer = L.num * R.den
      rden = L.den * R.num
    }
    const s = simplifyFraction(rnumer, rden)
    if (!s) return { mixed: 'Invalid input', dec: 'Invalid input' }
    return improperToMixed(s.num, s.den)
  }

  const handleCalculate = () => {
    setErr('')
    setResWhole('')
    setResNum('')
    setResDen('')
    setResDec('')
    if (ld !== '' && Number(ld) === 0) { setErr('Left denominator cannot be zero'); return }
    if (rd !== '' && Number(rd) === 0) { setErr('Right denominator cannot be zero'); return }
    const out = compute()
    if (out.mixed === 'Invalid input' || out.dec === 'Invalid input') { setErr('Invalid inputs'); return }

    // parse mixed string into parts
    const mixedStr = out.mixed // e.g. "3 1/2" or "2" or "1/3"
    let wholePart, numPart, denPart
    if (mixedStr.includes(' ')) {
      const [w, frac] = mixedStr.split(' ')
      wholePart = w
      if (frac.includes('/')) {
        const [n, d] = frac.split('/')
        numPart = n
        denPart = d
      }
    } else if (mixedStr.includes('/')) {
      wholePart = ''
      const [n, d] = mixedStr.split('/')
      numPart = n
      denPart = d
    } else {
      wholePart = mixedStr
      numPart = ''
      denPart = ''
    }

    setResWhole(wholePart)
    setResNum(numPart)
    setResDen(denPart)
    setResDec(formatDecimal(out.dec))
  }

  // allow only numeric chars (and control keys) for fraction parts
  function numericKeyFilter(e) {
    const allowed = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Enter']
    if (allowed.includes(e.key)) return
    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault()
    }
  }

  function wholeKeyFilter(e) {
    const allowed = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Enter', '-']
    if (allowed.includes(e.key)) return
    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault()
    }
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg mb-4">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Fraction Mixed Numbers</div>
      <div className="p-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

          <div className="flex items-center space-x-2">
            <div className="flex flex-col justify-center">
              <input
                value={lw}
                onChange={e => setLw(e.target.value)}
                onKeyDown={wholeKeyFilter}
                inputMode="numeric"
                className="w-12 border rounded px-2 py-1 text-center"
                placeholder="W"
              />
            </div>

            {/* Fraction */}
            <div className="flex flex-col items-center w-12">
              <input
                value={ln}
                onChange={e => setLn(e.target.value)}
                onKeyDown={numericKeyFilter}
                inputMode="numeric"
                className="w-full border rounded px-2 py-1 text-center"
                placeholder="N"
              />
              <hr className="w-full border-black my-1" />
              <input
                value={ld}
                onChange={e => setLd(e.target.value)}
                onKeyDown={numericKeyFilter}
                inputMode="numeric"
                className="w-full border rounded px-2 py-1 text-center"
                placeholder="D"
              />
            </div>
          </div>

          {/* operation select */}
          <div>
            <select value={op} onChange={e => setOp(e.target.value)} className="border rounded px-3 py-2">
              <option value="+">+</option>
              <option value="-">-</option>
              <option value="*">*</option>
              <option value="/">/</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <div className="flex flex-col justify-center">
              <input
                value={rw}
                onChange={e => setRw(e.target.value)}
                onKeyDown={wholeKeyFilter}
                inputMode="numeric"
                className="w-12 border rounded px-2 py-1 text-center"
                placeholder="W"
              />
            </div>

            <div className="flex flex-col items-center w-12">
              <input
                value={rn}
                onChange={e => setRn(e.target.value)}
                onKeyDown={numericKeyFilter}
                inputMode="numeric"
                className="w-full border rounded px-2 py-1 text-center"
                placeholder="N"
              />
              <hr className="w-full border-black my-1" />
              <input
                value={rd}
                onChange={e => setRd(e.target.value)}
                onKeyDown={numericKeyFilter}
                inputMode="numeric"
                className="w-full border rounded px-2 py-1 text-center"
                placeholder="D"
              />
            </div>
          </div>

        </div>


        <div>
          <label className="block text-gray-700 mb-2">Result</label>
          <div className="flex items-center gap-3">
            <input type="text" value={resWhole} readOnly className="w-12 sm:w-16 border rounded px-2 py-1 text-center bg-gray-100" />
            <div className="flex flex-col items-center w-12 sm:w-16">
              <input type="text" value={resNum} readOnly className="w-full border rounded px-2 py-1 text-center bg-gray-100" />
              <hr className="w-full border-black my-1" />
              <input type="text" value={resDen} readOnly className="w-full border rounded px-2 py-1 text-center bg-gray-100" />
            </div>
            <div className="ml-2">Decimal: <span className="font-mono">{resDec}</span></div>
          </div>
        </div>

        {err && <div className="text-red-600 text-sm">{err}</div>}

        <button onClick={handleCalculate} className="w-full bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition">Calculate</button>
      </div>
    </div>
  )
}
