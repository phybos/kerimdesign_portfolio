/* Site behaviour: clock, project carousel, language switch, React Bits effects */
import { splitText, revealOnScroll, magnetize, spotlightCards, clickSpark } from './react-bits.js'

/* Language toggle: EN ↔ RU, preserves current page path */
function languageToggle() {
  document.querySelectorAll('[data-lang-toggle]').forEach(button => {
    button.addEventListener('click', () => {
      const next = button.dataset.langToggle === 'ru' ? 'en' : 'ru'
      const path = location.pathname.replace(/^\/(en|ru)(?=\/|$)/, '')
      const base = path === '' ? '/' : path
      location.href = `/${next}${base}${location.search}`
    })
  })
}

/* Amsterdam clock, identical to the reference */
function clock() {
  const el = document.getElementById('clock')
  if (!el) return
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Amsterdam',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  })
  const tick = () => { el.textContent = fmt.format(new Date()) }
  tick()
  setInterval(tick, 1000)
}

/* Testimonial carousel */
function carousel() {
  const wrap = document.getElementById('slides')
  const slides = [...document.querySelectorAll('#slides .slide')]
  const dots = [...document.querySelectorAll('#dots .dot')]
  const prev = document.getElementById('prev')
  const next = document.getElementById('next')
  if (!wrap || !slides.length || !prev || !next) return
  let i = 0
  const animated = !!window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches
  function flags() {
    dots.forEach((d, k) => d.classList.toggle('is-active', k === i))
    prev.setAttribute('aria-disabled', String(i === 0))
    next.setAttribute('aria-disabled', String(i === slides.length - 1))
  }
  if (!animated) {
    const show = n => {
      i = Math.max(0, Math.min(slides.length - 1, n))
      slides.forEach((s, k) => s.classList.toggle('is-active', k === i))
      flags()
    }
    prev.onclick = () => show(i - 1)
    next.onclick = () => show(i + 1)
    show(0)
    return
  }
  wrap.classList.add('is-animated')
  const parts = slides.map(el => ({
    el,
    avatar: el.querySelector('.slide__avatar'),
    words: [...el.querySelectorAll('.slide__text .w')],
  }))
  const setActive = n => slides[n].classList.add('is-active')
  let tl = null
  function go(n) {
    n = Math.max(0, Math.min(slides.length - 1, n))
    if (n === i) return
    const dir = n > i ? 1 : -1
    const out = parts[i], into = parts[n]
    const from = into.el.offsetHeight
    setActive(n)
    i = n
    gsap.killTweensOf([...out.words, ...into.words, out.avatar, into.avatar, wrap])
    gsap.set(into.words, { opacity: 0, y: dir * 9 })
    gsap.set(into.avatar, { opacity: 0, scale: 0.8 })
    tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      onComplete: () => { slides.forEach((s, k) => { if (k !== i) s.classList.remove('is-active') }); flags() }
    })
    tl.to(wrap, { height: from, duration: 0.36 }, 0)
    tl.to(out.words, { opacity: 0, y: -dir * 9, duration: 0.22, stagger: 0.006 }, 0)
    tl.to(out.avatar, { opacity: 0, duration: 0.2 }, 0)
    tl.to(into.avatar, { opacity: 1, scale: 1, duration: 0.3 }, 0.12)
    tl.to(into.words, { opacity: 1, y: 0, duration: 0.32, stagger: 0.018 }, 0.14)
  }
  flags()
  prev.onclick = () => go(i - 1)
  next.onclick = () => go(i + 1)
}

/* Project sheet: video scales out of the card, then details reveal */
function projectSheet() {
  const sheet = document.getElementById('sheet')
  const panel = document.getElementById('sheet-panel')
  const veil = document.getElementById('sheet-veil')
  const hero = document.getElementById('sheet-hero')
  const body = document.getElementById('sheet-body')
  const closeBtn = document.getElementById('sheet-close')
  const scroll = document.getElementById('sheet-scroll')
  if (!sheet || !panel || !hero || !body) return
  let cur = null, tl = null

  function open(slug) {
    const card = document.querySelector(`.card[data-project="${slug}"]`)
    const tpl = document.getElementById(`detail-${slug}`)
    const video = card?.querySelector('.card__media video')
    if (!card || !tpl || !video) return
    cur = { card, video }
    hero.replaceChildren()
    body.replaceChildren(tpl.content.cloneNode(true))
    const clone = video.cloneNode(true)
    clone.removeAttribute('style')
    clone.classList.add('sheet__video')
    clone.autoplay = true
    hero.appendChild(clone)
    sheet.hidden = false
    document.body.style.overflow = 'hidden'
    scroll.scrollTop = 0
    panel.focus()
    panel.scrollTop = 0
    const blocks = body.querySelectorAll('.sheet__block')
    const hasGsap = !!window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches
    if (hasGsap) {
      gsap.set(blocks, { opacity: 0, y: 14 })
      gsap.to(blocks, { opacity: 1, y: 0, duration: 0.4, stagger: 0.07, delay: 0.25, ease: 'power2.out' })
      gsap.fromTo(panel, { x: '100%' }, { x: 0, duration: 0.55, ease: 'power3.out' })
      gsap.fromTo(veil, { opacity: 0 }, { opacity: 1, duration: 0.4 })
    }
  }
  function close() {
    if (!cur) return
    const finish = () => {
      sheet.hidden = true
      document.body.style.overflow = ''
      cur = null
    }
    const hasGsap = !!window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches
    if (hasGsap) {
      gsap.to(panel, { x: '100%', duration: 0.4, ease: 'power3.in' })
      gsap.to(veil, { opacity: 0, duration: 0.4, onComplete: finish })
    } else finish()
  }
  document.querySelectorAll('.card__open').forEach(btn =>
    btn.addEventListener('click', () => open(btn.closest('.card').dataset.project)))
  closeBtn?.addEventListener('click', close)
  veil?.addEventListener('click', close)
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close() })
}

/* Gutenberg-style split of the about copy into words for the intro */
function prepareWords() {
  document.querySelectorAll('.about__text').forEach(root => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    const texts = []
    while (walker.nextNode()) texts.push(walker.currentNode)
    texts.forEach(node => {
      if (!node.nodeValue.trim()) return
      const frag = document.createDocumentFragment()
      node.nodeValue.split(/(\s+)/).forEach(part => {
        if (!part) return
        if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part))
        else {
          const span = document.createElement('span')
          span.className = 'w'
          span.textContent = part
          frag.appendChild(span)
        }
      })
      node.parentNode.replaceChild(frag, node)
    })
  })
}

function init() {
  languageToggle()
  clock()
  prepareWords()
  carousel()
  projectSheet()

  const about = document.querySelector('.about__text')
  if (about) splitText(about, { stagger: 38, delay: 250 })
  revealOnScroll(document.querySelectorAll('.rb-reveal'))
  magnetize(document.querySelector('.about .btn'))
  spotlightCards(document.querySelectorAll('.card'))
  clickSpark()
}

init()
document.addEventListener('astro:page-load', init)
