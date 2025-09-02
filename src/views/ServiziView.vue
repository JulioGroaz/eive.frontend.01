<template>
  <section class="page servizi">
    <div>
      <h1>Servizi</h1>
      <p>Siti vetrina, web app, e-commerce, integrazioni API, mobile.</p>
      <router-link to="/contatti"><button>Richiedi informazioni</button></router-link>
    </div>
  </section>
</template>

<script setup>
import { useHead } from '@unhead/vue'
useHead({
  title: 'Servizi — Eive',
  meta: [
    { name: 'description', content: 'Sviluppo siti, web app, e-commerce e integrazioni API. UX, performance e SEO.' },
    { property: 'og:title', content: 'Servizi — Eive' },
    { property: 'og:description', content: 'Siti, web app, e-commerce, integrazioni API.' },
    { property: 'og:type', content: 'website' }
  ],
  link: [
    { rel: 'canonical', href: 'https://www.esempio.it/servizi' }
  ]
})
</script>

<style scoped>
.servizi {
  background: #0ea5e9;
  /* azzurro */
  color: #003244;
}
</style>
