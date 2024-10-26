<script setup lang="ts">
import NetworkError from '@/components/NetworkError.vue';
import OlympicService from '@/services/OlympicService';
import type { Username } from '@/types';
import { onMounted, ref, type Ref } from 'vue';

const allUser: Ref<Username[]> = ref([]);
const networkError = ref(false);

function loadAllUsers() {
    networkError.value = false;
  OlympicService.getAllUsers()
    .then((response) => {
      allUser.value = response.data
    })
    .catch((error) => {
      console.error('There was an error!', error);
      networkError.value = true;
    });
}

onMounted(() => {
    loadAllUsers();
})

</script>

<template>
    <div class="flex flex-col justify-center items-center mt-10 ">
        <p class="text-3xl text-white">Users List</p>
        <div class="mt-5 flex flex-col">
            <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-transparent font-bebasNeue">
                    <tr>
                        <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider">No.</th>
                        <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider">User_ID</th>
                        <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider">First Name</th>
                        <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider">Last Name</th>
                        <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider">Email</th>
                        <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider">Username</th>
                    </tr>
                </thead>
                <tbody class="bg-transparent divide-y divide-gray-200">
                    <tr 
                        v-for="(user, index) in allUser" 
                        :key="index" 
                        class="hover:bg-color4 cursor-pointer text-center font-oswald"
                    >
                        <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-md font-medium text-white">{{ index + 1 }}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-md font-medium text-white">{{ user.id }}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-md font-medium text-white">{{ user.firstname }}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-md text-white">{{ user.lastname }}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-md text-white">{{ user.email }}</div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap">
                        <div class="text-md text-white">{{ user.username }}</div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>