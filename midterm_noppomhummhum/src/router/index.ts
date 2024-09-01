import { createRouter, createWebHistory } from 'vue-router';
import MedalsView from '@/views/MedalsView.vue';
import CountryDetailView from '@/views/event/CountryDetailView.vue';
import CountryLayoutView from '@/views/event/CountryLayoutView.vue';
import CheerUpView from '@/views/event/CheerUpView.vue';
import NetworkError from '@/components/NetworkError.vue';
import { useCountryStore } from '@/stores/countryStore'; 
import OlympicService from '@/services/OlympicService';
import NotFoundPage from '@/components/NotFoundPage.vue';
import SportTable from '@/components/SportTable.vue';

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
      beforeEnter: (to) => {
        const code = parseInt(to.params.code as string, 10);
        const countryStore = useCountryStore();
        return OlympicService.getCountrieById(code)
          .then((response) => {
            countryStore.setCountry(response.data);
          })
          .catch((error) => {
            if (error.response && error.response.status === 404) {
              return {
                name: 'not-found-page',
                params: { resource: 'country' }
              };
            } else if (!error.response) {
              // Handle network error
              return {
                name: 'network-error'
              };
            }
          });
      },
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
          component: SportTable
        }
      ]
    },
    {
      path: '/not-found',
      name: 'not-found-page',
      component: NotFoundPage
    },
    {
      path: '/network-error',
      name: 'network-error',
      component: NetworkError
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/not-found'
    },
    
  ]
});

export default router;
