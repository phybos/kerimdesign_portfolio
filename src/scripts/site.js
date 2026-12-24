/* Site behaviour: clock, project sheet, language switch, React Bits effects */
import { splitText, revealOnScroll, magnetize, spotlightCards, clickSpark } from './react-bits.js'

/* Untitled UI ButtonGroup: single-selection radiogroup with arrow keys */
function languageToggle() {
  const group = document.querySelector('.untitled-button-group')
  if (!group) return
  const buttons = [...group.querySelectorAll('[data-lang-toggle]')]

  function go(next) {
    localStorage.setItem('lang', next)
    const path = location.pathname.replace(/^\/(en|ru)(?=\/|$)/, '')
    const base = path === '' || path === '/' ? '' : path.replace(/^\//, '')
    const target = next === 'en' ? `/en/${base}` : `/${base}`
    location.href = `${target}${location.search}${location.hash}`
  }

  buttons.forEach(button => {
    button.addEventListener('click', () => go(button.dataset.langToggle))
    button.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      e.preventDefault()
      const idx = buttons.indexOf(button)
      const other = buttons[(idx + (e.key === 'ArrowRight' ? 1 : buttons.length - 1)) % buttons.length]
      other.focus()
      go(other.dataset.langToggle)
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

/* Project sheet: entire card is clickable, with a dedicated expand icon */
function projectSheet() {
  const sheet = document.getElementById('sheet')
  const panel = document.getElementById('sheet-panel')
  const veil = document.getElementById('sheet-veil')
  const hero = document.getElementById('sheet-hero')
  const body = document.getElementById('sheet-body')
  const closeBtn = document.getElementById('sheet-close')
  const scroll = document.getElementById('sheet-scroll')
  if (!sheet || !panel || !hero || !body) return
  let cur = null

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
  document.querySelectorAll('.card[data-project]').forEach(card => {
    card.setAttribute('role', 'button')
    card.setAttribute('tabindex', '0')
    card.addEventListener('click', () => open(card.dataset.project))
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        open(card.dataset.project)
      }
    })
  })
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
  projectSheet()

  const about = document.querySelector('.about__text')
  if (about) splitText(about, { stagger: 38, delay: 250 })

  // Smooth entrance for every top-level block on the page
  const revealTargets = document.querySelectorAll(
    '.rb-reveal, .statusbar, .about__actions, .works__head, .articles, .services > .section-label, .services__list, .page-cta, .footer-links, .back-link, .article-row, .article-body'
  )
  revealOnScroll([...new Set(revealTargets)], { threshold: 0.04, stagger: 60 })
  magnetize(document.querySelector('.about .btn'))
  spotlightCards(document.querySelectorAll('.card'))
  clickSpark()
}

init()
document.addEventListener('astro:page-load', init)
