<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import ImageUpload from '@/components/ImageUpload.vue';
import type { Username } from '@/types';
import { RouterLink } from 'vue-router';
import apiClient from '@/services/AxiosClient';

const authStore = useAuthStore();
const firstname = ref('');
const lastname = ref('');
const username = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const avatar = ref<File | null>(null);

const onFileChange = (event: Event) => {
    const target = event.target as HTMLInputElement;
    avatar.value = target.files ? target.files[0] : null;
};

const register = async () => {
    if (password.value !== confirmPassword.value) {
        alert('Passwords do not match!');
        return;
    }
    try {
        // First, register the user without the avatar
        await authStore.register(
            firstname.value,
            lastname.value,
            username.value,
            email.value,
            password.value,
            avatar.value
        );

        // After user registration, upload the avatar
        if (avatar.value) {
            const formData = new FormData();
            formData.append('avatar', avatar.value);
            formData.append('username', username.value); // Pass the username to identify the user

            await apiClient.post('/uploadAvatar', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            console.log('Avatar uploaded successfully');
        }
        console.log('User registered successfully');
    } catch (error) {
        console.error('Registration error:', error);
    }
};

</script>

<template>
    <div class="flex items-center justify-center min-h-screen bg-gray-900 px-6 py-12 lg:px-8">
        <div class="sm:mx-auto sm:w-full sm:max-w-sm bg-gray-800 rounded-lg shadow-lg p-6 border border-indigo-500/30">
            <img class="mx-auto h-20 w-auto mb-4" src="../assets/olympic.png" alt="Olympic logo">
            <h2 class="text-center text-2xl font-bold tracking-tight text-white mb-6">
                Create your account
            </h2>
            <form @submit.prevent="register" class="space-y-6">
                <div>
                    <label for="firstname" class="block text-sm font-medium text-gray-300">
                        First Name
                    </label>
                    <input
                        v-model="firstname"
                        type="text"
                        id="firstname"
                        placeholder="Enter your first name"
                        class="mt-1 w-full p-2 rounded-lg focus:ring-2 focus:ring-indigo-500 shadow-sm bg-gray-700 text-white border-none"
                    />
                </div>

                <div>
                    <label for="lastname" class="block text-sm font-medium text-gray-300">
                        Last Name
                    </label>
                    <input
                        v-model="lastname"
                        type="text"
                        id="lastname"
                        placeholder="Enter your last name"
                        class="mt-1 w-full p-2 rounded-lg focus:ring-2 focus:ring-indigo-500 shadow-sm bg-gray-700 text-white border-none"
                    />
                </div>

                <div>
                    <label for="username" class="block text-sm font-medium text-gray-300">
                        Username
                    </label>
                    <input
                        v-model="username"
                        type="text"
                        id="username"
                        placeholder="Enter your username"
                        class="mt-1 w-full p-2 rounded-lg focus:ring-2 focus:ring-indigo-500 shadow-sm bg-gray-700 text-white border-none"
                    />
                </div>

                <div>
                    <label for="email" class="block text-sm font-medium text-gray-300">
                        Email
                    </label>
                    <input
                        v-model="email"
                        type="email"
                        id="email"
                        placeholder="Enter your email"
                        class="mt-1 w-full p-2 rounded-lg focus:ring-2 focus:ring-indigo-500 shadow-sm bg-gray-700 text-white border-none"
                    />
                </div>

                <div>
                    <label for="password" class="block text-sm font-medium text-gray-300">
                        Password
                    </label>
                    <input
                        v-model="password"
                        type="password"
                        id="password"
                        placeholder="Enter your password"
                        class="mt-1 w-full p-2 rounded-lg focus:ring-2 focus:ring-indigo-500 shadow-sm bg-gray-700 text-white border-none"
                    />
                </div>

                <div>
                    <label for="confirmPassword" class="block text-sm font-medium text-gray-300">
                        Confirm Password
                    </label>
                    <input
                        v-model="confirmPassword"
                        type="password"
                        id="confirmPassword"
                        placeholder="Confirm your password"
                        class="mt-1 w-full p-2 rounded-lg focus:ring-2 focus:ring-indigo-500 shadow-sm bg-gray-700 text-white border-none"
                    />
                </div>

                <div>
                    <label for="avatar" class="block text-sm font-medium text-gray-300">
                        Avatar
                    </label>
                    <input
                        @change="onFileChange"
                        type="file"
                        id="avatar"
                        class="mt-1 w-full p-2 rounded-lg focus:ring-2 focus:ring-indigo-500 shadow-sm bg-gray-700 text-white border-none"
                    />
                </div>

                <div>
                    <RouterLink :to="{name: 'login'}" @click.prevent="register">
                        <button
                        type="submit"
                        class="w-full bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-500 transition duration-200 focus:ring-2 focus:ring-indigo-400 shadow-lg"
                    >
                        Register
                    </button>
                    </RouterLink>
                    
                </div>
            </form>
            <p class="mt-6 text-center text-sm text-gray-400">
                Already have an account?
                <router-link to="{ name: 'login' }" class="font-semibold text-indigo-400 hover:text-indigo-300">
                    Log in here
                </router-link>
            </p>
        </div>
    </div>
</template>
