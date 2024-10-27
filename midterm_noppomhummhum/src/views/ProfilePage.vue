<script setup lang="ts">
import OlympicService from '@/services/OlympicService';
import { useAuthStore } from '@/stores/auth';
import { onMounted, ref } from 'vue';
import type { Username } from '@/types';
import { RouterLink } from 'vue-router';

const authStore = useAuthStore();
const user = ref<Username | null>(null);

function handleFetchUser() {
    OlympicService.getUser(authStore.currentUserName)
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
                <img class="w-32 h-32 rounded-full object-cover mr-1" 
                     src="D:\Year3\Compo project\project-1-noppo-mhummhum\midterm_noppomhummhum\src\assets\adminPic.jpg" 
                     alt="Avatar" />
                <span class="mt-2">Edit Image</span>
            </div>
            <div class="h-32 w-px bg-white"></div>
            <div>
                <ul class="text-xl">
                    <li>
                        Username: {{ user?.username }}
                    </li>
                    <li>
                        Email: {{ user?.email }}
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
