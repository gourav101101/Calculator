export function gcd(a, b) {
  a = Math.abs(a)
  b = Math.abs(b)
  if (!b) return a
  while (b) {
    const t = a % b
    a = b
    b = t
  }
  return a
}

