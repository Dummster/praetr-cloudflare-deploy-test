import { rand } from './util.js'

// A twinkling, parallaxing starfield split across two depth layers.
export function mountStars (root, count) {
  count = count || 150
  var far = document.createElement('div'); far.className = 'star-layer'
  var near = document.createElement('div'); near.className = 'star-layer'
  for (var i = 0; i < count; i++) {
    var s = document.createElement('div')
    s.className = 'star'
    var size = Math.random() < 0.86 ? 1 : 2
    s.style.width = s.style.height = size + 'px'
    s.style.left = rand(0, 100) + '%'
    s.style.top = rand(0, 100) + '%'
    s.style.animationDelay = rand(0, 4) + 's'
    s.style.animationDuration = rand(2.4, 5.5) + 's'
    ;(i % 3 === 0 ? near : far).appendChild(s)
  }
  root.appendChild(far); root.appendChild(near)
  window.addEventListener('mousemove', function (e) {
    var dx = e.clientX / window.innerWidth - 0.5
    var dy = e.clientY / window.innerHeight - 0.5
    far.style.transform = 'translate(' + (dx * 10) + 'px,' + (dy * 10) + 'px)'
    near.style.transform = 'translate(' + (dx * 28) + 'px,' + (dy * 28) + 'px)'
  })
}
