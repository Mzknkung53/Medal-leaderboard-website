import { defineStore } from 'pinia';
import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type { Username } from '@/types';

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
        token: null as string | null,
        user: null as Username | null
    }),
    getters: {
        currentUserName(): string {
            return this.user?.username || '';
        }
    },
    actions: {
        login(username: string, password: string) {
            return apiClient.post('/api/v1/auth/authenticate', {
                username: username,
                password: password
            }).then((response) => {
                this.token = response.data.access_token;
        
                // Ensure you are setting all required fields
                this.user = {
                    id: response.data.id, // Assuming your backend returns this
                    firstname: response.data.firstname, // Assuming your backend returns this
                    lastname: response.data.lastname, // Assuming your backend returns this
                    username: response.data.username, // This is what you had
                    email: response.data.email // Assuming your backend returns this
                };  
        
                // Store in localStorage
                localStorage.setItem('access_token', this.token as string);
                localStorage.setItem('user', JSON.stringify(this.user));
        
                // Set default Authorization header for Axios
                axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;
                return response;
            });
        },
        logout() {
            console.log('logout');
            this.token = null;
            this.user = null;
            localStorage.removeItem('access_token');
            localStorage.removeItem('user');
        },
        reload(token: string, user: Username) {
            this.token = token;
            this.user = user;
        }
    },
});
