import './assets/style.css';
import '@/services/AxiosInterceptorSetup';
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';

const app = createApp(App);
import { inject } from '@vercel/analytics';
import { useAuthStore } from './stores/auth';

app.use(createPinia());
app.use(router);
inject();
const authStore = useAuthStore();

const token = localStorage.getItem('access_token');
const user = JSON.parse(localStorage.getItem('user') || 'null');

if (token && user) {
    authStore.reload(token, user);
}

app.mount('#app');
