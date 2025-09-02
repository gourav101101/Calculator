import { percentOf, whatPercent, percentDifference, percentChange, percentToDecimal, percentToFraction } from './percentageUtils'

test('percentOf basic', () => {
  const r = percentOf(25, 200)
  expect(r.ok).toBe(true)
  expect(r.value).toBe(50)
})

test('whatPercent basic', () => {
  const r = whatPercent(50, 200)
  expect(r.ok).toBe(true)
  expect(r.value).toBe(25)
})

test('percentDifference basic', () => {
  const r = percentDifference(100, 80)
  expect(r.ok).toBe(true)
  // difference = 20 / 90 *100 = 22.222...
  expect(r.value).toBeCloseTo(22.2222, 3)
})

test('percentChange basic', () => {
  const r = percentChange(100, 120)
  expect(r.ok).toBe(true)
  expect(r.value).toBe(20)
})

test('percentToDecimal basic', () => {
  const r = percentToDecimal(12.5)
  expect(r.ok).toBe(true)
  expect(r.value).toBeCloseTo(0.125)
})

test('percentToFraction basic', () => {
  const r = percentToFraction(12.5)
  expect(r.ok).toBe(true)
  expect(r.frac).toBe('1/8')
  expect(r.decimal).toBeCloseTo(0.125)
})

