// Pure helpers (kept stable across v1 -> v2 so the test suite stays green
// through the demo). The scene's randomness, orbit math, and tagline copy
// live here so they can be unit-tested without a browser.
export function rand (min, max) {
  return min + Math.random() * (max - min)
}
export function orbitXY (angleDeg, radius) {
  var a = angleDeg * Math.PI / 180
  return { x: Math.cos(a) * radius, y: Math.sin(a) * radius }
}
export function tagline (version) {
  return version >= 2 ? 'cleared for launch' : 'a safe place to ship'
}
