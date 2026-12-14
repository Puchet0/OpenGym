import { describe, it, expect } from 'vitest'
import { PLATE_STACK, plateLevel, plateWeight, nearestPlateLevel } from './plates.js'

const KG = [4.5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54, 59, 64, 68, 73, 77, 82, 86, 91]

describe('PLATE_STACK', () => {
  it('has 20 levels ascending, each with lb, kg and pin', () => {
    expect(PLATE_STACK).toHaveLength(20)
    expect(PLATE_STACK.map(r => r.level)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1))
    PLATE_STACK.forEach(r => {
      expect(typeof r.lb).toBe('number')
      expect(typeof r.kg).toBe('number')
      expect(typeof r.pin).toBe('boolean')
    })
  })

  it('weighs 10 lb per level', () => {
    PLATE_STACK.forEach(r => expect(r.lb).toBe(r.level * 10))
  })

  it('matches the published kilogram column', () => {
    expect(PLATE_STACK.map(r => r.kg)).toEqual(KG)
  })

  it('marks only level 9 with the yellow pin', () => {
    expect(PLATE_STACK.filter(r => r.pin).map(r => r.level)).toEqual([9])
  })
})

describe('plateLevel', () => {
  it('returns the row for a valid level', () => {
    expect(plateLevel(1)).toEqual({ level: 1, lb: 10, kg: 4.5, pin: false })
    expect(plateLevel(20)).toEqual({ level: 20, lb: 200, kg: 91, pin: false })
  })

  it('rejects levels outside 1..20 and non-integers', () => {
    expect(plateLevel(0)).toBeNull()
    expect(plateLevel(21)).toBeNull()
    expect(plateLevel(2.5)).toBeNull()
    expect(plateLevel('2')).toBeNull()
    expect(plateLevel(NaN)).toBeNull()
  })
})

describe('plateWeight', () => {
  it('reads the weight in the requested unit', () => {
    expect(plateWeight(9, 'lb')).toBe(90)
    expect(plateWeight(9, 'kg')).toBe(41)
  })

  it('treats anything other than lb as kg', () => {
    expect(plateWeight(9, 'kg')).toBe(41)
    expect(plateWeight(9, 'stone')).toBe(41)
  })

  it('returns null for an invalid level', () => {
    expect(plateWeight(0, 'kg')).toBeNull()
    expect(plateWeight(21, 'lb')).toBeNull()
    expect(plateWeight(2.5, 'kg')).toBeNull()
  })
})

describe('nearestPlateLevel', () => {
  it('returns 1 for a non-positive weight', () => {
    expect(nearestPlateLevel(0, 'kg')).toBe(1)
    expect(nearestPlateLevel(-10, 'kg')).toBe(1)
    expect(nearestPlateLevel(5, 'kg')).toBe(1)
  })

  it('picks the closest level', () => {
    expect(nearestPlateLevel(46, 'kg')).toBe(10)
    expect(nearestPlateLevel(90, 'lb')).toBe(9)
  })

  it('breaks ties toward the lower level', () => {
    expect(nearestPlateLevel(95, 'lb')).toBe(9)
  })

  it('clamps above the top of the stack', () => {
    expect(nearestPlateLevel(300, 'kg')).toBe(20)
  })
})
