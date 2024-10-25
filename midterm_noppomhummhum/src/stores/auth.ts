import { defineStore } from 'pinia'
import axios from 'axios'
import type { AxiosInstance } from 'axios'

const apiClient: AxiosInstance = axios.create({
    baseURL: "http://localhost:8080/",
    withCredentials: false,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
    }
})

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: null as string | null
    }),
    actions: {
        login(username: string, password: string) {
            return apiClient.post('/api/v1/auth/authenticate', {
                username: username,
                password: password
            }).then((response) => {
                this.token = response.data.access_token
                localStorage.setItem('access_token', this.token as string)
                return response
            })
        },
        logout() {
            console.log('logout')
            this.token = null
            localStorage.removeItem('access_token')
            localStorage.removeItem('user')
        },
        // isAdmin(): boolean {
        //     return this.user?.roles.includes('ROLE_ADMIN') || false
        // }
    },
    
})
