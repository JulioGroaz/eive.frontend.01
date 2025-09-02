<template>
  <div ref="wrap" class="fullpage">
    <HomeView />
    <ServiziView />
    <ContattiView />
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import HomeView from './HomeView.vue'
import ServiziView from './ServiziView.vue'
import ContattiView from './ContattiView.vue'

const wrap = ref(null)
let sections = []
let index = 0
let locked = false

function scrollToIndex(i) {
  const el = sections[i]
  if (!el) return
  wrap.value?.scrollTo({ top: el.offsetTop, behavior: 'smooth' })
}

function onWheel(e) {
  if (locked || !sections.length) return
  const dir = e.deltaY > 0 ? 1 : -1
  const next = Math.min(Math.max(index + dir, 0), sections.length - 1)
  if (next === index) return
  e.preventDefault() // previeni solo quando esegui lo “scatto”
  locked = true
  index = next
  scrollToIndex(index)
  setTimeout(() => { locked = false }, 700)
}

onMounted(async () => {
  await nextTick()
  // calcola padding per header/footer fissi
  const header = document.querySelector('.site-header')
  const footer = document.querySelector('.site-footer')
  const top = header?.offsetHeight || 0
  const bottom = footer?.offsetHeight || 0
  wrap.value?.style.setProperty('--hf-top', `${top}px`)
  wrap.value?.style.setProperty('--hf-bottom', `${bottom}px`)

  sections = Array.from(wrap.value.querySelectorAll('.page'))
  // ascolta lo scroll sul wrapper (non su window)
  wrap.value.addEventListener('wheel', onWheel, { passive: false })
})

onBeforeUnmount(() => {
  wrap.value?.removeEventListener('wheel', onWheel)
})
</script>

<style scoped>
.fullpage {
  height: 100svh;
  width: 100vw;
  overflow-y: auto;
  scroll-behavior: smooth;
  scroll-snap-type: y mandatory;
  overscroll-behavior-y: contain;
  /* evita che il contenuto resti sotto header/footer fissi */
  scroll-padding-top: var(--hf-top, 0px);
  scroll-padding-bottom: var(--hf-bottom, 0px);
  padding-top: var(--hf-top, 0px);
  padding-bottom: var(--hf-bottom, 0px);
}

/* applica agli elementi .page dei componenti figli */
.fullpage :deep(.page) {
  min-height: calc(100svh - var(--hf-top, 0px) - var(--hf-bottom, 0px));
  width: 100vw;
  scroll-snap-align: start;
  display: grid;
  place-items: center;
  padding: 0 1rem;
}
</style>
