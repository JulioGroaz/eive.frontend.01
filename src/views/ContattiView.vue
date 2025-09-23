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
import ContactForm from '@/components/ContactForm.vue'
</script>

<style scoped>
.contatti {
  background: #22c55e;
  /* verde */
  color: #05331a;
}
</style>
