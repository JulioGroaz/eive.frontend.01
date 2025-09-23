import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import routes from './router'

// Bootstrap CSS (prima dei tuoi stili)
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

// I TUOI stili dopo
import './assets/main.css'

// Bootstrap JS (per componenti interattivi)
import 'bootstrap'

const app = createApp(App)

const router = createRouter({
  history: createWebHistory(),
  routes,
  // niente salti bruschi: lascia che SnapLayout gestisca lo scroll
  scrollBehavior(to, from, savedPosition) {
    return savedPosition ?? false
  },
})

app.use(router)

router.isReady().then(() => app.mount('#app'))
