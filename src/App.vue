<template>
  <header class="site-header">
    <nav class="nav">
      <div class="container">
        <router-link to="/" class="brand">Eive</router-link>
        <ul>
          <li><router-link to="/">Home</router-link></li>
          <li><router-link to="/servizi">Servizi</router-link></li>
          <li><router-link to="/contatti">Contatti</router-link></li>
        </ul>
      </div>
    </nav>
  </header>

  <main class="site-main">
    <router-view />
  </main>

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

/* altezze fisse coerenti con il padding del body (64/40) */
.site-header {
  top: 0;
  height: 64px;
  background: #111827;
  color: #fff;
}

.site-footer {
  bottom: 0;
  height: 40px;
  background: #111827;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: .9;
}

/* nav a tutta altezza header, con contenitore centrale */
.nav {
  height: 100%;
}

.container {
  height: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 1rem;

  display: flex;
  align-items: center;
  justify-content: space-between;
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
  color: #fff;
}

.brand {
  font-weight: 800;
}

/* il contenitore dei contenuti tra header e footer */
.site-main {
  min-height: calc(100svh - 64px - 40px);
}
</style>
