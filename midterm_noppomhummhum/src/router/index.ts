// index.ts
import { createRouter, createWebHistory } from 'vue-router';
import MedalsView from '@/views/MedalsView.vue';
import CountryDetailView from '@/views/event/CountryDetailView.vue';
import CountryLayoutView from '@/views/event/CountryLayoutView.vue';
import CheerUpView from '@/views/event/CheerUpView.vue';
import SportView from '@/views/event/SportView.vue';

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
      component: CountryLayoutView,
      props: true,
      children: [
        {
          path: '',
          name: 'country-detail',
          component: CountryDetailView
        },
        {
          path: 'cheerup',
          name: 'cheerup',
          component: CheerUpView
        },
        {
          path: 'sport',
          name: 'sport',
          component: SportView
        }
      ]
    }
  ]
});

export default router;
