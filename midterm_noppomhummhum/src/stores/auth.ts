import { defineStore } from 'pinia';
import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type { Username } from '@/types';

// Set up the Axios instance
const apiClient: AxiosInstance = axios.create({
    baseURL: "http://localhost:8080/",
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
    }
});

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: null as string | null,
        user: null as Username | null
    }),
    getters: {
        currentUserName(): string {
            return this.user?.username || '';
        },
        isAdmin(): boolean {
            return this.user?.roles?.includes("ROLE_ADMIN") || false;
        }
    },
    actions: {
        async login(username: string, password: string) {
            const response = await apiClient.post('/api/v1/auth/authenticate', {
                username,
                password
            });

            // Set token and user data from response
            this.token = response.data.access_token;
            this.user = {
                id: response.data.id,
                roles: response.data.roles,
                firstname: response.data.firstname,
                lastname: response.data.lastname,
                username: response.data.username,
                email: response.data.email,
            };

            // Store in localStorage
            localStorage.setItem('access_token', this.token as string);
            localStorage.setItem('user', JSON.stringify(this.user));

            // Set the default Authorization header for all Axios requests
            axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;
            return response;
        },
        logout() {
            this.token = null;
            this.user = null;
            localStorage.removeItem('access_token');
            localStorage.removeItem('user');
            delete axios.defaults.headers.common['Authorization'];
        },
        reload() {
            // Reload token and user from localStorage if they exist
            const storedToken = localStorage.getItem('access_token');
            const storedUser = localStorage.getItem('user');

            if (storedToken && storedUser) {
                this.token = storedToken;
                this.user = JSON.parse(storedUser);

                // Set the default Authorization header for all Axios requests
                axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;
            }
        }
    }
});
