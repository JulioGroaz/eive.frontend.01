<template>
  <section class="page home">
    <div>
      <h1>Eive — Soluzioni web su misura</h1>
      <p>Realizziamo siti, web app e integrazioni affidabili e veloci.</p>
      <router-link to="/servizi"><button>Scopri i servizi</button></router-link>
    </div>
  </section>
</template>

<script setup>
import { useHead } from '@unhead/vue'
useHead({
  title: 'Eive — Sviluppo web e software',
  meta: [
    { name: 'description', content: 'Sito vetrina di Eive: sviluppo web, app e integrazioni API. Prestazioni, SEO e design.' },
    { property: 'og:title', content: 'Eive — Sviluppo web e software' },
    { property: 'og:description', content: 'Web, app e integrazioni API. Prestazioni e SEO.' },
    { property: 'og:type', content: 'website' }
  ],
  link: [
    // aggiorna con il tuo dominio finale
    { rel: 'canonical', href: 'https://www.esempio.it/' }
  ]
})
</script>

<style scoped>
.home {
  /* colore acceso per test dello scroll */
  background: #ef4444;
  /* rosso */
  color: #450a0a;
}
</style>
