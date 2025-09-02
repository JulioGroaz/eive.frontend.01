export default [
  { path: '/', name: 'home', component: () => import('../views/FullpageSnap.vue') },
  { path: '/servizi', name: 'servizi', component: () => import('../views/ServiziView.vue') },
  { path: '/contatti', name: 'contatti', component: () => import('../views/ContattiView.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]
