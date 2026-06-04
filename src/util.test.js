import { describe, it, expect } from 'vitest'
import { rand, orbitXY, tagline } from './util.js'

describe('rand', () => {
  it('stays within the requested range', () => {
    for (var i = 0; i < 200; i++) {
      var v = rand(2, 5)
      expect(v).toBeGreaterThanOrEqual(2)
      expect(v).toBeLessThanOrEqual(5)
    }
  })
})

describe('orbitXY', () => {
  it('0deg sits at radius on the x axis', () => {
    var p = orbitXY(0, 100)
    expect(Math.round(p.x)).toBe(100)
    expect(Math.round(p.y)).toBe(0)
  })
  it('90deg sits at radius on the y axis', () => {
    var p = orbitXY(90, 100)
    expect(Math.round(p.x)).toBe(0)
    expect(Math.round(p.y)).toBe(100)
  })
})

describe('tagline', () => {
  it('v1 reads "a safe place to ship"', () => {
    expect(tagline(1)).toBe('a safe place to ship')
  })
  it('v2 reads "cleared for launch"', () => {
    expect(tagline(2)).toBe('cleared for launch')
  })
  it('treats anything past v2 as the upgraded copy', () => {
    expect(tagline(7)).toBe('cleared for launch')
  })
})
