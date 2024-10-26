import './assets/style.css'
import '@/services/AxiosInterceptorSetup'
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)


import { inject } from '@vercel/analytics'
import { useAuthStore } from './stores/auth'
app.use(createPinia())
app.use(router)
inject()

const authStore = useAuthStore()
authStore.reload();

app.mount('#app')
