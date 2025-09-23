export default [
  { path: '/',        name: 'home',     component: () => import('../views/SnapPage.vue') },
  { path: '/servizi', name: 'servizi',  component: () => import('../views/SnapPage.vue') },
  { path: '/contatti',name: 'contatti', component: () => import('../views/SnapPage.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]
