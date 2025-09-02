// Utility functions for percentage calculations
export function percentOf(p, n) {
  const pp = Number(p)
  const nn = Number(n)
  if (!isFinite(pp) || !isFinite(nn)) return { ok: false, error: 'Invalid input' }
  return { ok: true, value: (pp / 100) * nn }
}

export function whatPercent(part, whole) {
  const a = Number(part)
  const b = Number(whole)
  if (!isFinite(a) || !isFinite(b) || b === 0) return { ok: false, error: 'Invalid input' }
  return { ok: true, value: (a / b) * 100 }
}

export function percentDifference(aVal, bVal) {
  const a = Number(aVal)
  const b = Number(bVal)
  if (!isFinite(a) || !isFinite(b) || (Math.abs(a) + Math.abs(b)) === 0) return { ok: false, error: 'Invalid input' }
  return { ok: true, value: (Math.abs(a - b) / ((Math.abs(a) + Math.abs(b)) / 2)) * 100 }
}

export function percentChange(oldVal, newVal) {
  const o = Number(oldVal)
  const n = Number(newVal)
  if (!isFinite(o) || !isFinite(n) || o === 0) return { ok: false, error: 'Invalid input' }
  return { ok: true, value: ((n - o) / o) * 100 }
}

export function percentToDecimal(p) {
  const pp = Number(p)
  if (!isFinite(pp)) return { ok: false, error: 'Invalid input' }
  return { ok: true, value: pp / 100 }
}

export function percentToFraction(p) {
  const pp = Number(p)
  if (!isFinite(pp)) return { ok: false, error: 'Invalid input' }
  // convert percent to fraction and reduce using gcd
  function gcd(a, b) {
    a = Math.abs(a)
    b = Math.abs(b)
    while (b) {
      const t = b
      b = a % b
      a = t
    }
    return a
  }

  // handle decimals by scaling
  const s = String(p)
  let factor = 1
  if (s.includes('.')) {
    const dec = s.split('.')[1].length
    factor = Math.pow(10, dec)
  }
  let num = Math.round(pp * factor)
  let den = 100 * factor
  const g = gcd(num, den)
  num = num / g
  den = den / g
  return { ok: true, frac: `${num}/${den}`, decimal: num / den }
}

