<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import ImageUpload from '@/components/ImageUpload.vue';
import type { Username } from '@/types';

const user = ref<Username>({
    id : 0,
    firstname: '',
    lastname: '',
    username: '',
    email: '',
    roles: [],
    avatar: [],
})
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
    const file = target.files ? target.files[0] : null;
};

const register = () => {
    if (password.value !== confirmPassword.value) {
        alert("Passwords do not match!");
        return;
    }
    authStore.register(firstname.value, lastname.value, username.value, email.value, password.value, avatar.value)
        .then(() => {
            console.log("User registered successfully");
        })
        .catch((error) => {
            console.error("Registration error:", error);
        });
};
</script>

<template>
    <div class="flex items-center justify-center min-h-screen bg-gray-100">
        <div class="bg-white p-8 rounded shadow-md w-full max-w-md">
            <h2 class="text-2xl font-bold mb-6 text-center">Register</h2>
            <form @submit.prevent="register">
                <div class="mb-4">
                    <label class="block text-gray-700">First Name</label>
                    <input
                        v-model="firstname"
                        type="text"
                        class="w-full p-2 border rounded mt-1"
                        placeholder="Enter your first name"
                    />
                </div>
                <div class="mb-4">
                    <label class="block text-gray-700">Last Name</label>
                    <input
                        v-model="lastname"
                        type="text"
                        class="w-full p-2 border rounded mt-1"
                        placeholder="Enter your last name"
                    />
                </div>
                <div class="mb-4">
                    <label class="block text-gray-700">Username</label>
                    <input
                        v-model="username"
                        type="text"
                        class="w-full p-2 border rounded mt-1"
                        placeholder="Enter your username"
                    />
                </div>
                <div class="mb-4">
                    <label class="block text-gray-700">Email</label>
                    <input
                        v-model="email"
                        type="email"
                        class="w-full p-2 border rounded mt-1"
                        placeholder="Enter your email"
                    />
                </div>
                <div class="mb-4">
                    <label class="block text-gray-700">Avatar</label>
                    <ImageUpload v-model="user.avatar" />
                </div>
                <div class="mb-4">
                    <label class="block text-gray-700">Password</label>
                    <input
                        v-model="password"
                        type="password"
                        class="w-full p-2 border rounded mt-1"
                        placeholder="Enter your password"
                    />
                </div>
                <div class="mb-6">
                    <label class="block text-gray-700">Confirm Password</label>
                    <input
                        v-model="confirmPassword"
                        type="password"
                        class="w-full p-2 border rounded mt-1"
                        placeholder="Confirm your password"
                    />
                </div>
                <RouterLink :to="{ name: 'login' }" @click.prevent="register">
                <button 
                    type="submit"
                    class="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                >
                    Register
                </button>
                </RouterLink>
            </form>
        </div>
    </div>
</template>
