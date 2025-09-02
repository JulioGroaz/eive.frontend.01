import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
// import { createHead } from '@unhead/vue'
import App from './App.vue'
import routes from './router'
import './assets/main.css'

const app = createApp(App)

const router = createRouter({
  history: createWebHistory(),
  routes,
})

app.use(router)
// app.use(createHead())

router.isReady().then(() => app.mount('#app'))
