(function () {
  'use strict'

  var NAV_OFFSET = 72
  var SECTION_IDS = ['home', 'solutions', 'industries', 'support']

  var mobileToggle = document.querySelector('[data-mobile-toggle]')
  var mobileNav = document.querySelector('[data-mobile-nav]')
  var navLinks = document.querySelectorAll('[data-nav-link]')

  function setMobileOpen(open) {
    if (!mobileNav) return
    mobileNav.hidden = !open
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false')
  }

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', function () {
      setMobileOpen(mobileNav.hidden)
    })
  }

  if (mobileNav) {
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileOpen(false)
      })
    })
  }

  function updateActiveNav() {
    var active = 'home'
    var bestTop = -Infinity
    SECTION_IDS.forEach(function (id) {
      var el = document.getElementById(id)
      if (!el) return
      var top = el.getBoundingClientRect().top
      if (top <= NAV_OFFSET + 100 && top > bestTop) {
        bestTop = top
        active = id
      }
    })
    navLinks.forEach(function (link) {
      var href = link.getAttribute('href')
      if (!href || href.charAt(0) !== '#') return
      var id = href.split('#').pop()
      if (!id) return
      if (id === active) {
        link.classList.add('nav-link--active')
      } else {
        link.classList.remove('nav-link--active')
      }
    })
  }

  if (document.getElementById('home')) {
    window.addEventListener('scroll', updateActiveNav, { passive: true })
    updateActiveNav()
  }
})()
