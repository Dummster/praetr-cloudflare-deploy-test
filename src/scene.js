import { mountStars } from './stars.js'
import { tagline } from './util.js'

// ── the scene ───────────────────────────────────────────────────────────────
// v2: the mothership arrives. A flying saucer drops in with a tractor beam and
// the alien lights up in response. Same export, so Praetr swaps it cleanly.
var ALIEN =
  '<svg class="alien-svg" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">' +
    '<defs>' +
      '<radialGradient id="headg" cx="50%" cy="36%" r="72%">' +
        '<stop offset="0%" stop-color="#163d28"/><stop offset="60%" stop-color="#0b2016"/><stop offset="100%" stop-color="#06120c"/>' +
      '</radialGradient>' +
      '<radialGradient id="eyeg" cx="50%" cy="32%" r="75%">' +
        '<stop offset="0%" stop-color="#0d2418"/><stop offset="100%" stop-color="#020805"/>' +
      '</radialGradient>' +
    '</defs>' +
    '<path class="head" d="M100 16 C44 16 24 64 30 112 C35 154 60 206 100 226 C140 206 165 154 170 112 C176 64 156 16 100 16 Z" fill="url(#headg)" stroke="#4ade80" stroke-width="2.5"/>' +
    '<g class="eyes">' +
      '<ellipse class="eye" cx="71" cy="116" rx="17" ry="24" fill="url(#eyeg)" stroke="#4ade80" stroke-width="1.3" transform="rotate(-14 71 116)"/>' +
      '<ellipse class="eye" cx="129" cy="116" rx="17" ry="24" fill="url(#eyeg)" stroke="#4ade80" stroke-width="1.3" transform="rotate(14 129 116)"/>' +
      '<circle class="glint" cx="66" cy="106" r="3" fill="#bdf5d4"/>' +
      '<circle class="glint" cx="124" cy="106" r="3" fill="#bdf5d4"/>' +
    '</g>' +
    '<g class="face" stroke="#2f7a52" stroke-width="2" stroke-linecap="round" fill="none">' +
      '<line x1="96" y1="160" x2="96" y2="165"/><line x1="104" y1="160" x2="104" y2="165"/>' +
      '<path d="M93 187 Q100 190.5 107 187"/>' +
    '</g>' +
  '</svg>'

var SAUCER =
  '<div class="ufo"><div class="ufo-anim">' +
    '<div class="beam"></div>' +
    '<svg class="saucer-svg" viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
        '<linearGradient id="discg" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#a9c2b6"/><stop offset="50%" stop-color="#5c7a6c"/><stop offset="100%" stop-color="#26352e"/>' +
        '</linearGradient>' +
        '<radialGradient id="domeg" cx="50%" cy="85%" r="85%">' +
          '<stop offset="0%" stop-color="#d6ffe9"/><stop offset="100%" stop-color="#4ade80"/>' +
        '</radialGradient>' +
      '</defs>' +
      '<ellipse class="dome" cx="130" cy="52" rx="44" ry="30" fill="url(#domeg)" opacity="0.92"/>' +
      '<ellipse class="disc" cx="130" cy="64" rx="122" ry="26" fill="url(#discg)" stroke="#4ade80" stroke-width="1.5"/>' +
      '<g class="lights">' +
        '<circle cx="56" cy="68" r="4.5"/><circle cx="93" cy="77" r="4.5"/><circle cx="130" cy="80" r="4.5"/><circle cx="167" cy="77" r="4.5"/><circle cx="204" cy="68" r="4.5"/>' +
      '</g>' +
    '</svg>' +
  '</div></div>'

export function mountScene (root) {
  var stars = document.createElement('div'); stars.className = 'stars'
  root.appendChild(stars)
  mountStars(stars, 200)

  root.insertAdjacentHTML('beforeend',
    '<div class="glow"></div>' +
    SAUCER +
    '<div class="orbit"><span class="satellite"></span></div>' +
    '<div class="alien alien--react"><div class="alien-anim">' + ALIEN + '</div></div>' +
    '<div class="tagline tagline--big"><span class="slash">praetr //</span> ' + tagline(2) + '</div>'
  )

  var alien = root.querySelector('.alien')
  window.addEventListener('mousemove', function (e) {
    var dx = e.clientX / window.innerWidth - 0.5
    var dy = e.clientY / window.innerHeight - 0.5
    alien.style.setProperty('--px', (dx * 16) + 'px')
    alien.style.setProperty('--py', (dy * 16) + 'px')
  })
}
