import { createRouter, createWebHistory } from 'vue-router'
import MedalsView from '@/views/MedalsView.vue'
import CountryDetailView from '@/views/event/CountryDetailView.vue'
import CountryLayouitView from '@/views/event/CountryLayoutView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'medals-view',
      component: MedalsView
    },
    {
      path: '/page:pageNumber',
      name: 'medals-page-view',
      component: MedalsView,
      props: true
    },
    {
      path: '/country/:code',
      name: 'country-layout',
      component: CountryLayouitView,
      props: true,
      children: [
        {
          path: '',
          name: 'country-detail',
          component: CountryDetailView
        }
      ]
    }
  ]
})


export default router
