// index.ts
import { createRouter, createWebHistory } from 'vue-router';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css'; // Import the CSS for NProgress
import MedalsView from '@/views/MedalsView.vue';
import CountryDetailView from '@/views/event/CountryDetailView.vue';
import CountryLayoutView from '@/views/event/CountryLayoutView.vue';
import CheerUpView from '@/views/event/CheerUpView.vue';
import NetworkError from '@/components/NetworkError.vue';
import { useCountryStore } from '@/stores/countryStore'; 
import OlympicService from '@/services/OlympicService';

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
        NProgress.start(); // Start the progress bar before entering the route

        const code = parseInt(to.params.code as string);
        const countryStore = useCountryStore();
        return OlympicService.getCountrieById(code)
          .then((response) => {
            countryStore.setCountry(response.data);
            NProgress.done(); // Finish the progress bar once data is loaded
          })
          .catch((error) => {
            NProgress.done(); // Finish the progress bar in case of an error
            if (error.response && error.response.status === 404) {
              return {
                name: '404-resource-view',
                params: { resource: 'country' }
              };
            } else if (!error.response) {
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
        }
      ]
    },
    {
      path: '/network-error',
      name: 'network-error',
      component: NetworkError
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/network-error'
    }
  ]
});

router.beforeEach((to, from, next) => {
  NProgress.start(); 
  next();
});

router.afterEach(() => {
  NProgress.done(); 
});

export default router;
