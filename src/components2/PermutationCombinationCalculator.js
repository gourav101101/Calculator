/* global BigInt */
import React, { useState } from 'react'

export default function PermutationCombinationCalculator() {
  const [nVal, setNVal] = useState('')
  const [rVal, setRVal] = useState('')
  const [permResult, setPermResult] = useState('')
  const [combResult, setCombResult] = useState('')
  const [err, setErr] = useState('')

  const calculate = () => {
    setErr('')
    setPermResult('')
    setCombResult('')

    if (nVal === '') { setErr('Enter total amount (n)'); return }
    if (rVal === '') { setErr('Enter amount in subset (r)'); return }

    const nNum = Number(nVal)
    const rNum = Number(rVal)

    if (!Number.isFinite(nNum) || !Number.isFinite(rNum)) { setErr('Invalid input'); return }
    if (!Number.isInteger(nNum) || !Number.isInteger(rNum)) { setErr('n and r must be integers'); return }
    if (nNum < 0 || rNum < 0) { setErr('n and r must be non-negative'); return }
    if (rNum > nNum) { setErr('r must be <= n'); return }

    // compute nPr using BigInt by multiplying n*(n-1)*...*(n-r+1)
    const n = BigInt(nNum)
    const r = BigInt(rNum)

    let nPr = 1n
    for (let i = 0n; i < r; i++) {
      nPr *= (n - i)
    }

    // compute r! for nCr denominator
    let rFact = 1n
    for (let i = 1n; i <= r; i++) rFact *= i

    let nCr
    if (r === 0n) {
      nCr = 1n
    } else {
      nCr = nPr / rFact
    }

    setPermResult(nPr.toString())
    setCombResult(nCr.toString())
  }

  return (
    <div className="bg-white w-full rounded-lg shadow-lg">
      <div className="bg-red-500 text-white text-center py-3 rounded-t-lg text-lg font-semibold">Permutation and Combination Calculator</div>
      <div className="p-6 space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Total amount in set (n)</label>
          <input value={nVal} onChange={e => setNVal(e.target.value)} onKeyDown={e => e.key === 'Enter' && calculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="n (integer, >= 0)" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Amount in each subset (r)</label>
          <input value={rVal} onChange={e => setRVal(e.target.value)} onKeyDown={e => e.key === 'Enter' && calculate()} className={`w-full border rounded px-3 py-2 ${err ? 'border-red-500' : ''}`} placeholder="r (integer, 0 <= r <= n)" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Permutations (nPr)</label>
          <input type="text" value={permResult} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Combinations (nCr)</label>
          <input type="text" value={combResult} readOnly className="w-full border rounded px-3 py-2 bg-gray-100" />
          {err && <div className="text-red-600 text-sm mt-1">{err}</div>}
        </div>

        <div>
          <button onClick={calculate} className="w-full bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition">Calculate</button>
        </div>
      </div>
    </div>
  )
}
