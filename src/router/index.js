import { createRouter, createWebHistory } from 'vue-router'

import home from '@/components/vew/home.vue'
import about from '@/components/vew/about.vue'
import portfólio from '@/components/vew/portfólio.vue'
import service from '@/components/vew/service.vue'
import represented from '@/components/vew/reepresentated.vue'
import blog from '@/components/vew/blog.vue'
import contact from '@/components/vew/contact.vue'

const routes = [
  { path: '/', component: home },
  { path: '/sobre', component: about },
  { path: '/servico', component: service},
  { path: '/protfolio', component: portfólio },
  { path: '/blog', component: blog },
  { path: '/reepresentantes', component: represented },
  { path: '/contacto', component: contact },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})
export default router
