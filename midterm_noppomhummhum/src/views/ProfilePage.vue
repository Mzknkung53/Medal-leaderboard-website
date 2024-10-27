<script setup lang="ts">
import OlympicService from '@/services/OlympicService';
import { useAuthStore } from '@/stores/auth';
import { onMounted, ref } from 'vue';
import type { Username } from '@/types';
import { RouterLink } from 'vue-router';

const authStore = useAuthStore();
const user = ref<Username | null>(null);

function handleFetchUser() {
    const userId = authStore.currentUserId;
    console.log(userId, authStore.currentUserName)
    OlympicService.getUser(userId)
        .then((response) => {
            console.log('User data fetched:', response.data); // Debugging line
            user.value = response.data; // Assuming response.data is a single user object
        })
        .catch((error) => {
            console.log('Error: ', error);
        });
}

onMounted(() => {
    handleFetchUser();
});
</script>

<template>
    <div class="flex justify-center items-center flex-col text-white font-oswald">
        <div class="col-2 flex justify-center items-center mt-12 space-x-6 text-white font-oswald">
            <!-- Image Avatar -->
            <div class="flex justify-center items-center flex-col">
                <div class="flex flex-wrap justify-center gap-4 mt-4">
                    <img
                    v-for="image in user?.avatar"
                    :key="image"
                    :src="image"
                    alt=""
                    class="rounded-lg shadow-md w-60 h-auto object-cover"
                    />
                </div>
            </div>
            <div class="h-32 w-px bg-white"></div>
            <div>
                <ul class="text-xl">
                    <li>
                        Username: {{ user?.username }}
                    </li>
                </ul>
            </div>
        </div>
        <div class="flex space-x-4 mt-12">
            <RouterLink :to="{ name: 'profile-edit' }">
                <button class="mt-12 bg-purple-500 p-2 rounded-md">Edit Profile</button>
            </RouterLink>
            <RouterLink :to="{ name: 'avatar-update' }">
                <button class="mt-12 bg-purple-500 p-2 rounded-md">Edit Avatar</button>
            </RouterLink>
        </div>
    </div>
</template>
