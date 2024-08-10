import { createRouter, createWebHistory } from 'vue-router'
import MedalsView from '@/views/MedalsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'medals-view',
      component: MedalsView
    },

  ]
})

export default router
