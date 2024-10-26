<script setup lang="ts">
import { onMounted, ref, type Ref } from 'vue';
import OlympicService from '@/services/OlympicService';
import type { Username } from '@/types';
import axios from 'axios';
import { useRouter } from 'vue-router';
import path from 'path';

// Define refs for users and network error tracking
const allUser: Ref<Username[]> = ref([]);
const router = useRouter()
const networkError = ref(false);
const errorMessage = ref(''); // To display error messages if needed

// Fetch all users when the component is mounted
onMounted(async () => {
    try {
        const response = await OlympicService.getAllUsers();
        allUser.value = response.data; // Assuming response.data contains the array of users
    } catch (error) {
        console.error('Error fetching users:', error);
        networkError.value = true; // Set error flag
        errorMessage.value = 'Error loading users. Please try again later.'; // Set error message
    }
});

// Handle role changes for a user
async function handleRoleChange(userId: number, currentRoles: string[]) {
    const newRole = currentRoles.includes('ROLE_ADMIN') ? 'ROLE_USER' : 'ROLE_ADMIN'; // Toggle role

    // Optimistically update the UI
    const user = allUser.value.find((u) => u.id === userId);
    if (user) {
        user.roles = [newRole]; // Update the role locally
    }

    try {
        const token = localStorage.getItem('access_token')
        await axios.put(`http://localhost:8080/updateRole/${userId}`, { roles: [newRole] }, {
            headers: {
                Authorization: `Bearer ${token}` // Include your JWT token here
            }
        });

        console.log('User role updated successfully!'); 
        router.push({path: '/'})
    } catch (error) {
        console.error('Failed to update role:', error.response ? error.response.data : error.message);
        if (user) {
            user.roles = currentRoles; // Revert back to original roles on failure
        }
        alert('Failed to update user role. Please try again.'); // User feedback for error
    }
}
</script>

<template>
    <div class="flex flex-col justify-center items-center mt-10">
        <p class="text-3xl text-white">Users List</p>
        <div v-if="networkError" class="text-red-500">{{ errorMessage }}</div>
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
                        <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider">Role</th>
                        <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody class="bg-transparent divide-y divide-gray-200">
                    <tr 
                        v-for="(user, index) in allUser" 
                        :key="user.id" 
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
                        <td class="px-6 py-4 whitespace-nowrap">
                            <div class="text-md text-white">{{ user.roles }}</div>
                        </td>
                        <td>
                            <button 
                                @click="handleRoleChange(user.id, user.roles)" 
                                class="text-black text-sm font-oswald p-2 rounded-lg bg-purple-700"
                            >
                                {{ user.roles.includes('ROLE_ADMIN') ? 'DOWNGRADE USER' : 'UPGRADE USER' }}
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>
