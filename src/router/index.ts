import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Servers from '@/views/Servers.vue'
import Promotion from '@/views/Promotion.vue'
import Statistics from '@/views/Statistics.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/servers',
      name: 'servers',
      component: Servers,
    },
    {
      path: '/promotion',
      name: 'promotion',
      component: Promotion,
    },
    {
      path: '/statistics',
      name: 'statistics',
      component: Statistics,
    },
  ],
})

export default router