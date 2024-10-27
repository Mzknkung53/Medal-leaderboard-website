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
            return this.user?.username ?? ''; // Default to an empty string if undefined
        },
        currentUserId(): number {
            return this.user?.id ?? 0; // Default to 0 if undefined
        },
        isAdmin(): boolean {
            return this.user?.roles?.includes("ROLE_ADMIN") ?? false; // Default to false if undefined
        },
        authorizationHeader(): string {
            return `Bearer ${this.token ?? ''}`; // Handle token being null
        },
        currentUserAvatar(): string { 
            return this.user?.avatar[0] ?? localStorage.getItem('userAvatar') ?? ''; // Safe access with defaults
        }
    },
    actions: {
        login(username: string, password: string) {
            return apiClient.post('/api/v1/auth/authenticate', {
                username: username,
                password: password
            }).then((response) => {
                this.token = response.data.access_token;
                this.user = {
                    id: response.data.userId,
                    roles: response.data.roles,
                    firstname: response.data.firstname,
                    lastname: response.data.lastname,
                    username: response.data.username,
                    email: response.data.email,
                    avatar: response.data.avatar || []
                };

                localStorage.setItem('access_token', this.token as string);
                localStorage.setItem('user', JSON.stringify(this.user));
                localStorage.setItem('userId', JSON.stringify(this.user.id));

                this.updateAvatarInLocalStorage();

                axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;
                return response;
            });
        },
        register(firstname: string, lastname: string, username: string, email: string, password: string, avatar: File | null) {
            const formData = new FormData();
            formData.append('firstname', firstname);
            formData.append('lastname', lastname);
            formData.append('username', username);
            formData.append('email', email);
            formData.append('password', password);
            if (avatar) formData.append('avatar', avatar);

            return apiClient.post('/api/v1/auth/register', formData)
                .then((response) => {
                    this.token = response.data.accessToken;
                    this.user = {
                        id: response.data.id,
                        roles: response.data.roles,
                        firstname: response.data.firstname,
                        lastname: response.data.lastname,
                        username: response.data.username,
                        email: response.data.email,
                        avatar: response.data.avatar || []
                    };

                    localStorage.setItem('access_token', this.token as string);
                    localStorage.setItem('user', JSON.stringify(this.user));

                    this.updateAvatarInLocalStorage();

                    axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;
                    return response;
                });
        },
        logout() {
            this.token = null;
            this.user = null;
            localStorage.removeItem('access_token');
            localStorage.removeItem('user');
            localStorage.removeItem('userAvatar'); // Clear avatar on logout
        },
        reload(token: string, user: Username) {
            this.token = token;
            this.user = user;
            this.updateAvatarInLocalStorage();
        },
        updateAvatar(newAvatar: string) {
            if (this.user) {
                this.user.avatar = [newAvatar];
                this.updateAvatarInLocalStorage();
            }
        },
        updateAvatarInLocalStorage() {
            if (this.user?.avatar.length) {
                localStorage.setItem('userAvatar', this.user.avatar[0]);
            } else {
                localStorage.removeItem('userAvatar');
            }
        }
    },
});
