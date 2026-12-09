/* HSM motion: entrance reveals, scroll-lit words, counters, tilt, parallax.
   Plain DOM, no dependencies. Elements are server-rendered; this only adds
   classes and inline transforms, so nothing is hidden if it fails to load. */
;(function () {
  if (window.__hsmMotion) return
  window.__hsmMotion = true
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  var root = document.documentElement
  root.classList.add('js')

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return
      var el = e.target
      el.classList.add('is-in')
      if (el.hasAttribute('data-count')) count(el)
      io.unobserve(el)
    })
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })

  function count(el) {
    var end = parseFloat(el.getAttribute('data-count'))
    if (isNaN(end) || reduce) return
    var start = parseFloat(el.getAttribute('data-from') || '0')
    var t0 = performance.now(), dur = 1600
    var fmt = function (n) { return Math.round(n).toString() }
    function tick(t) {
      var p = Math.min(1, (t - t0) / dur)
      var eased = 1 - Math.pow(1 - p, 4)
      el.textContent = fmt(start + (end - start) * eased) + (el.getAttribute('data-suffix') || '')
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }

  var words = [], tilts = new WeakSet(), parallax = []
  function scan(scope) {
    scope.querySelectorAll('[data-reveal]:not(.is-in),[data-split]:not(.is-in),[data-count]').forEach(function (el) {
      if (el.__seen) return
      el.__seen = true
      io.observe(el)
    })
    scope.querySelectorAll('[data-words]').forEach(function (el) {
      if (el.__seen) return
      el.__seen = true
      words.push(el)
    })
    scope.querySelectorAll('[data-parallax]').forEach(function (el) {
      if (el.__seen) return
      el.__seen = true
      parallax.push(el)
    })
    if (!reduce && window.matchMedia('(hover: hover)').matches) {
      scope.querySelectorAll('[data-tilt]').forEach(function (el) {
        if (tilts.has(el)) return
        tilts.add(el)
        var max = parseFloat(el.getAttribute('data-tilt')) || 6
        el.addEventListener('pointermove', function (e) {
          var r = el.getBoundingClientRect()
          var x = (e.clientX - r.left) / r.width - 0.5
          var y = (e.clientY - r.top) / r.height - 0.5
          el.style.transform = 'perspective(900px) rotateX(' + (-y * max) + 'deg) rotateY(' + (x * max) + 'deg) translateY(-4px)'
        })
        el.addEventListener('pointerleave', function () { el.style.transform = '' })
      })
    }
    onScroll()
  }

  var ticking = false
  function onScroll() {
    if (ticking) return
    ticking = true
    requestAnimationFrame(function () {
      ticking = false
      var vh = window.innerHeight
      words = words.filter(function (el) { return el.isConnected })
      words.forEach(function (el) {
        var r = el.getBoundingClientRect()
        var p = (vh * 0.85 - r.top) / (r.height + vh * 0.35)
        p = Math.max(0, Math.min(1, p))
        var ws = el.querySelectorAll('.w')
        var n = reduce ? ws.length : Math.round(p * ws.length)
        for (var i = 0; i < ws.length; i++) ws[i].classList.toggle('on', i < n)
      })
      if (reduce) return
      parallax = parallax.filter(function (el) { return el.isConnected })
      parallax.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect()
        var k = parseFloat(el.getAttribute('data-parallax')) || 0.1
        var off = Math.max(-48, Math.min(48, (r.top + r.height / 2 - vh / 2) * -k))
        el.style.transform = 'translate3d(0,' + off.toFixed(1) + 'px,0) scale(1.16)'
      })
    })
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  new MutationObserver(function () { scan(document) }).observe(document.body, { childList: true, subtree: true })
  scan(document)
})()
