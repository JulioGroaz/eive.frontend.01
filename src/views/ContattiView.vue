<template>
  <section class="page contatti">
    <div>
      <h1>Contattaci</h1>
      <p>Parlaci del tuo progetto: ti risponderemo a breve.</p>
      <ContactForm />
    </div>
  </section>
</template>

<script setup>
import { useHead } from '@unhead/vue'
import ContactForm from '@/components/ContactForm.vue'
useHead({
  title: 'Contatti — Eive',
  meta: [
    { name: 'description', content: 'Richiedi informazioni o un preventivo per il tuo progetto web o app.' },
    { property: 'og:title', content: 'Contatti — Eive' },
    { property: 'og:description', content: 'Richiedi informazioni o un preventivo.' },
    { property: 'og:type', content: 'website' }
  ],
  link: [
    { rel: 'canonical', href: 'https://www.esempio.it/contatti' }
  ]
})
</script>

<style scoped>
.contatti {
  background: #22c55e;
  /* verde */
  color: #05331a;
}
</style>
