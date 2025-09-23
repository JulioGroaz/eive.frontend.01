<template>
  <section class="page home">
    <div class="container py-5 text-white">
      <h1 class="display-5">Eive — Soluzioni web su misura</h1>
      <p class="lead">Realizziamo siti, web app e integrazioni affidabili e veloci.</p>
      <router-link to="/servizi">
        <button class="btn btn-light btn-lg">Scopri i servizi</button>
      </router-link>
    </div>
  </section>
</template>

<script setup>
// ...rimosso useHead per ora...
</script>

<style scoped>
.home {
  background: #ef4444;
  /* rosso */
  color: #450a0a;
}
</style>
