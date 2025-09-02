<template>
  <header class="site-header">
    <nav class="nav">
      <router-link to="/" class="brand">Eive</router-link>
      <ul>
        <li><router-link to="/">Home</router-link></li>
        <li><router-link to="/servizi">Servizi</router-link></li>
        <li><router-link to="/contatti">Contatti</router-link></li>
      </ul>
    </nav>
  </header>
  <router-view />
  <footer class="site-footer">
    <small>© {{ new Date().getFullYear() }} Eive. Tutti i diritti riservati.</small>
  </footer>
</template>

<script setup>
</script>

<style scoped>
.site-header,
.site-footer {
  position: fixed;
  left: 0;
  right: 0;
  z-index: 10;
}

.site-header {
  top: 0;
}

.site-footer {
  bottom: 0;
  text-align: center;
  padding: .5rem 1rem;
  opacity: .8;
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: .75rem 1rem;
}

.nav ul {
  display: flex;
  gap: 1rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav a {
  text-decoration: none;
  font-weight: 600;
}

.brand {
  font-weight: 800;
}
</style>
