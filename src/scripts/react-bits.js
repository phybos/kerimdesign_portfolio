/* React Bits effects (reactbits.dev), adapted to vanilla JS/CSS.
   MIT + Commons Clause — used as source components in this project. */

/* ── Split Text: word-by-word stagger intro ── */
export function splitText(root, { selector = '.w', stagger = 55, delay = 0 } = {}) {
  const words = root.querySelectorAll(selector)
  words.forEach((word, index) => {
    word.style.opacity = '0'
    word.style.transform = 'translateY(0.45em)'
    word.style.display = 'inline-block'
    word.style.transition = `opacity .5s ease, transform .55s cubic-bezier(.23,1,.32,1)`
    word.style.transitionDelay = `${delay + index * stagger}ms`
  })
  requestAnimationFrame(() => requestAnimationFrame(() => {
    words.forEach(word => {
      word.style.opacity = '1'
      word.style.transform = 'translateY(0)'
    })
  }))
}

/* ── Fade Content / Scroll Reveal: section entrance on scroll ── */
export function revealOnScroll(elements, { threshold = 0.06, stagger = 70 } = {}) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach(el => {
      el.style.opacity = '1'
      el.style.transform = 'none'
      el.style.filter = 'none'
    })
    return
  }
  const io = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting)
    visible.forEach((entry, index) => {
      const el = entry.target
      el.style.transitionDelay = `${index * stagger}ms`
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
      el.style.filter = 'blur(0)'
      io.unobserve(el)
    })
  }, { threshold, rootMargin: '0px 0px -24px 0px' })
  elements.forEach(el => {
    el.style.opacity = '0'
    el.style.transform = 'translateY(20px)'
    el.style.filter = 'blur(4px)'
    el.style.transition = 'opacity .6s ease, transform .7s cubic-bezier(.23,1,.32,1), filter .6s ease'
    io.observe(el)
  })
}

/* ── Magnetic button: eases toward the pointer, springs back on leave ── */
export function magnetize(element, { strength = 0.28 } = {}) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  element.style.transition = 'transform .35s cubic-bezier(.23,1,.32,1)'
  element.addEventListener('mousemove', e => {
    const r = element.getBoundingClientRect()
    const x = (e.clientX - r.left - r.width / 2) * strength
    const y = (e.clientY - r.top - r.height / 2) * strength
    element.style.transform = `translate(${x}px, ${y}px)`
  })
  element.addEventListener('mouseleave', () => { element.style.transform = 'translate(0,0)' })
}

/* ── Spotlight Card: light follows the cursor across cards ── */
export function spotlightCards(cards) {
  if (window.matchMedia('(pointer: coarse)').matches) return
  cards.forEach(card => {
    const highlight = document.createElement('span')
    highlight.className = 'rb-spotlight'
    card.appendChild(highlight)
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect()
      highlight.style.left = `${e.clientX - r.left}px`
      highlight.style.top = `${e.clientY - r.top}px`
    })
    card.addEventListener('mouseleave', () => {
      highlight.style.left = '-400px'
      highlight.style.top = '-400px'
    })
  })
}

/* ── Click Spark: small radiating sparks from the click point ── */
export function clickSpark() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  document.addEventListener('click', e => {
    const host = e.target instanceof Element ? e.target.closest('.btn, .card, .arrow') : null
    if (!host) return
    const r = host.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    for (let i = 0; i < 6; i++) {
      const s = document.createElement('span')
      s.className = 'rb-spark'
      const angle = (i / 6) * Math.PI * 2
      s.style.left = `${x}px`
      s.style.top = `${y}px`
      s.style.setProperty('--sx', `${Math.cos(angle) * 22}px`)
      s.style.setProperty('--sy', `${Math.sin(angle) * 22}px`)
      host.appendChild(s)
      s.addEventListener('animationend', () => s.remove())
    }
  })
}
