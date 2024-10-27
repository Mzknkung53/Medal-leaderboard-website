// index.ts
import { createRouter, createWebHistory } from 'vue-router';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css'; 

import MedalsView from '@/views/MedalsView.vue';
import CountryDetailView from '@/views/event/CountryDetailView.vue';
import CountryLayoutView from '@/views/event/CountryLayoutView.vue';
import CheerUpView from '@/views/event/CheerUpView.vue';
import NetworkError from '@/components/NetworkError.vue';
import { useCountryStore } from '@/stores/countryStore';
import OlympicService from '@/services/OlympicService';
import NotFoundPage from '@/components/NotFoundPage.vue';
import CountrySportView from '@/views/event/CountrySportView.vue';
import AboutUsPage from '@/views/AboutUsPage.vue';
import AddCountryView from '@/views/AddCountryView.vue';
import LoginViewPage from '@/views/LoginViewPage.vue';
import CountryEditView from '@/views/CountryEditView.vue';

import UserPageView from '@/views/UserPageView.vue';
import RegisterPageView from '@/views/RegisterPageView.vue';
import ImageUpload from '@/components/ImageUpload.vue';
import ProfilePage from '@/views/ProfilePage.vue';
import EditeProfilePage from '@/views/EditeProfilePage.vue';

import UpdateAvatarView from '@/views/UpdateAvatarView.vue';
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'medals-view',
      component: MedalsView,
    },
    {
      path: '/add-country',
      name: 'add-country',
      component: AddCountryView,
    },
    {
      path: '/page:pageNumber',
      name: 'medals-page-view',
      component: MedalsView,
      props: true,
    },
    {
      path: '/user-page/:pageNumber?',
      name: 'user-page-view',
      component: UserPageView,
      props: (route) => ({
        pageNumber: parseInt(route.params.pageNumber as string) || 1, 
      }),
    },
    {
      path: '/about-us',
      name: 'about-us-page',
      component: AboutUsPage,
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterPageView,
    },
    {
      path: '/image-upload',
      name: 'image-upload',
      component: ImageUpload,
    },
    {
      path: '/avatar-update',
      name: 'avatar-update',
      component: UpdateAvatarView
    },
    {
      path: '/login',
      name: 'login',
      component: LoginViewPage,
    },
    {
      path: '/profile/:id',
      name: 'profile',
      component: ProfilePage,
      props: true, // enables passing route params as props
    },
    {
      path: '/profile-edit/:id',
      name: 'profile-edit',
      component: EditeProfilePage,
      props: true
    },
    {
      path: '/country/:code',
      name: 'country-layout',
      component: CountryLayoutView,
      props: true,
      beforeEnter: (to) => {
        NProgress.start();
        const code = parseInt(to.params.code as string);
        const countryStore = useCountryStore();
        return OlympicService.getCountrieById(code)
          .then((response) => {
            countryStore.setCountry(response.data);
            NProgress.done();
          })
          .catch((error) => {
            NProgress.done();
            if (error.response && error.response.status === 404) {
              return {
                name: 'not-found-page',
                params: { resource: 'country' },
              };
            } else if (!error.response) {
              return { name: 'network-error' };
            }
          });
      },
      children: [
        {
          path: '',
          name: 'country-detail',
          component: CountryDetailView,
        },
        {
          path: 'cheerup',
          name: 'cheerup',
          component: CheerUpView,
        },
        {
          path: 'sport',
          name: 'sport',
          component: CountrySportView,
        },
        {
          path: 'edit',
          name: 'edit-country',
          component: CountryEditView,
          props: true,
        },
      ],
    },
    {
      path: '/not-found',
      name: 'not-found-page',
      component: NotFoundPage,
    },
    {
      path: '/network-error',
      name: 'network-error',
      component: NetworkError,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/not-found',
    },
  ],
});

router.beforeEach((to, from, next) => {
  NProgress.start();
  next();
});

router.afterEach(() => {
  NProgress.done();
});

export default router;
