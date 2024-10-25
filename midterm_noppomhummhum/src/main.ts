import './assets/style.css'
import '@/services/AxiosInterceptorSetup'
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

import { inject } from '@vercel/analytics'
app.use(createPinia())
app.use(router)
inject()

app.mount('#app')
