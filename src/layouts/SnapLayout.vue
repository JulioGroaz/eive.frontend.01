<template>
  <div ref="wrap" class="snap-wrap">
    <slot />
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const wrap = ref(null)
const sections = ref([])
const index = ref(0)
let io
let firstSyncDone = false
const route = useRoute()
const router = useRouter()

function collectSections() {
  const els = Array.from(wrap.value.querySelectorAll('.page'))
  sections.value = els.map((el) => {
    const id =
      el.classList.contains('home') ? 'home' :
        el.classList.contains('servizi') ? 'servizi' :
          el.classList.contains('contatti') ? 'contatti' :
            el.getAttribute('data-section') || ''
    return { el, id }
  })
}

function behaviorPref() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

function scrollToId(id, beh = behaviorPref()) {
  const i = sections.value.findIndex(s => s.id === id)
  if (i === -1) return { i: -1, top: 0 }
  index.value = i
  const top = sections.value[i].el.offsetTop
  wrap.value?.scrollTo({ top, behavior: beh })
  return { i, top }
}

// Attendi che lo scroll si “assesti” vicino al target (o timeout)
function waitSettled(targetTop, timeout = 800) {
  return new Promise((resolve) => {
    const start = performance.now()
    function tick() {
      const now = performance.now()
      const cur = wrap.value?.scrollTop ?? 0
      const close = Math.abs(cur - targetTop) <= 2
      if (close || now - start > timeout) return resolve()
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })
}

// IntersectionObserver: aggiorna l’URL quando una sezione è >60% visibile
function setupObserver() {
  io = new IntersectionObserver((entries) => {
    const visible = entries
      .filter(e => e.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
    if (!visible) return
    const el = visible.target
    const s = sections.value.find(s => s.el === el)
    if (!s) return
    const current = route.name
    if (s.id && current !== s.id) {
      router.replace({ name: s.id })
    }
  }, { root: wrap.value, threshold: 0.6 })
  sections.value.forEach(s => io.observe(s.el))
}

// “Uno scroll = una pagina”: usa una soglia e un lock per ogni gesto
let locked = false
let wheelAccum = 0
let wheelTimer = null
const WHEEL_THRESHOLD = 30  // soglia per gesture su mouse/trackpad
const COOLDOWN_MS = 600     // lock per evitare più salti nello stesso gesto

function step(dir) {
  const next = Math.min(Math.max(index.value + dir, 0), sections.value.length - 1)
  if (next === index.value) return
  locked = true
  const id = sections.value[next].id
  const { top } = scrollToId(id)
  router.replace({ name: id })
  waitSettled(top, 900).then(() => {
    setTimeout(() => { locked = false }, 50) // piccolo margine
  })
}

function onWheel(e) {
  if (!sections.value.length) return
  // Blocca l’inerzia continua: se siamo “in movimento” ignora
  if (locked) { e.preventDefault(); return }
  // Accumula delta e scatta solo quando superi la soglia
  wheelAccum += e.deltaY
  clearTimeout(wheelTimer)
  wheelTimer = setTimeout(() => { wheelAccum = 0 }, 180)
  if (Math.abs(wheelAccum) < WHEEL_THRESHOLD) return
  e.preventDefault()
  const dir = wheelAccum > 0 ? 1 : -1
  wheelAccum = 0
  step(dir)
}

// Supporto touch: uno swipe breve = una pagina
let touchStartY = 0
const TOUCH_THRESHOLD = 40
function onTouchStart(e) {
  if (!e.touches?.length) return
  touchStartY = e.touches[0].clientY
}
function onTouchMove(e) {
  if (locked) { e.preventDefault(); return }
  const dy = (e.touches?.[0]?.clientY ?? touchStartY) - touchStartY
  if (Math.abs(dy) < TOUCH_THRESHOLD) return
  e.preventDefault()
  const dir = dy < 0 ? 1 : -1
  touchStartY = e.touches?.[0]?.clientY ?? touchStartY
  step(dir)
}

onMounted(async () => {
  await nextTick()
  collectSections()
  setupObserver()

  // Listener solo dentro l’area contenuti (non sull’header)
  wrap.value?.addEventListener('wheel', onWheel, { passive: false })
  wrap.value?.addEventListener('touchstart', onTouchStart, { passive: true })
  wrap.value?.addEventListener('touchmove', onTouchMove, { passive: false })

  // Allinea alla route corrente al primo mount (senza animazione)
  if (route.name && typeof route.name === 'string') {
    scrollToId(route.name, 'auto')
  }
  firstSyncDone = true
})

onBeforeUnmount(() => {
  wrap.value?.removeEventListener('wheel', onWheel)
  wrap.value?.removeEventListener('touchstart', onTouchStart)
  wrap.value?.removeEventListener('touchmove', onTouchMove)
  if (io) io.disconnect()
})

// Se clicchi nel menu, scorri alla sezione corrispondente
watch(() => route.name, (name) => {
  if (!name || typeof name !== 'string') return
  if (!firstSyncDone) return
  scrollToId(name)
})
</script>

<style scoped>
.snap-wrap {
  height: calc(100svh - 64px - 40px);
  /* spazio tra header e footer fissi di App.vue */
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
  overscroll-behavior-y: contain;
}

/* Ogni sezione occupa “una pagina” */
.snap-wrap :deep(.page) {
  height: calc(100svh - 64px - 40px);
  width: 100vw;
  scroll-snap-align: start;
  display: grid;
  place-items: center;
  padding: 1rem;
}
</style>
