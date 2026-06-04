import { describe, it, expect } from 'vitest'
import { mountScene } from './scene.js'

describe('scene module', () => {
  it('exports a mountScene function the app can call', () => {
    expect(typeof mountScene).toBe('function')
  })
  it('takes a single root argument', () => {
    expect(mountScene.length).toBe(1)
  })
})
