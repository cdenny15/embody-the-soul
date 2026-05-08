import { describe, it, test, expect } from 'vitest'
import { normalize, normalizeDay } from './parser'

describe('normalize', () => {
    test('scales a mid-range value correctly', () => {
    expect(normalize(8400, 2000, 20000)).toBeCloseTo(0.355)
  })

    test('clamps values above max to 1', () => {
    expect(normalize(25000, 2000, 20000)).toBe(1)
  })

    test('clamps values below min to 0', () => {
    expect(normalize(500, 2000, 20000)).toBe(0)
  })
})

describe('normalizeDay', () => {
    test('excludes null signals from output', () => {    
        const day = { steps: 8400, activeCalories: null }
        const result = normalizeDay(day)
        expect(result.steps).toBeDefined()
        expect(result.activeCalories).toBeUndefined()
    })

    test('returns correct shape', () => {
        const day = { steps: 8400}
        const result = normalizeDay(day)
        expect(result.steps).toBeCloseTo(0.355)
    })
})

