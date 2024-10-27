<script setup lang="ts">
import { onMounted, ref, computed, type Ref, watch } from 'vue';
import OlympicService from '@/services/OlympicService';
import type { Username } from '@/types';
import axios from 'axios';
import { useRouter, useRoute } from 'vue-router';
import type { AxiosError } from 'axios';
import { useAuthStore } from '@/stores/auth';

// State Variables
const allUser: Ref<Username[]> = ref([]);
const router = useRouter();
const route = useRoute();
const networkError = ref(false);
const errorMessage = ref('');
const authStore = useAuthStore();

// Pagination State
const currentPage = ref(parseInt(route.params.pageNumber as string) || 1);
const usersPerPage = ref(5); // Limit set to 5 users per page
const totalUsers = computed(() => allUser.value.length);
const totalPages = computed(() => Math.ceil(totalUsers.value / usersPerPage.value));

// Determine if Next button should be disabled
const LastPage = computed(() => currentPage.value >= totalPages.value);

// Get the users for the current page
const paginatedUsers = computed(() => {
  const start = (currentPage.value - 1) * usersPerPage.value;
  const end = start + usersPerPage.value;
  return allUser.value.slice(start, end);
});

// Fetch users on mount
onMounted(async () => {
  try {
    const response = await OlympicService.getAllUsers();
    allUser.value = response.data;
  } catch (error) {
    console.error('Error fetching users:', error);
    networkError.value = true;
    errorMessage.value = 'Error loading users. Please try again later.';
  }
});

// Watch for page number changes from the URL
watch(() => route.params.pageNumber, (newVal) => {
  currentPage.value = parseInt(newVal as string) || 1;
});

// Handle Pagination Navigation
function nextPage() {
  if (currentPage.value < totalPages.value) {
    router.push({ path: `/user-page/${currentPage.value + 1}` });
  }
}

function prevPage() {
  if (currentPage.value > 1) {
    router.push({ path: `/user-page/${currentPage.value - 1}` });
  }
}

// Handle User Role Change
async function handleRoleChange(userId: number, currentRoles: string[]) {
  const newRole = currentRoles.includes('ROLE_ADMIN') ? 'ROLE_USER' : 'ROLE_ADMIN';
  const user = allUser.value.find((u) => u.id === userId);
  if (user) user.roles = [newRole]; // Optimistic UI update

  try {
    const token = localStorage.getItem('access_token');
    const updatedUser = { ...user, roles: [newRole] };

    await axios.put(`http://localhost:8080/updateRole/${userId}`, { roles: [newRole] }, {
      headers: { Authorization: `Bearer ${token}` },
    });

    authStore.reload(token as string, updatedUser as Username);
    console.log('Role updated successfully!');
    router.push({ path: '/' });
  } catch (error) {
    const axiosError = error as AxiosError;
    console.error('Failed to update role:', axiosError.response ? axiosError.response.data : axiosError.message);
    if (user) user.roles = currentRoles; // Revert on error
    alert('Failed to update user role. Please try again.');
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
            v-for="(user, index) in paginatedUsers" 
            :key="user.id" 
            class="hover:bg-color4 cursor-pointer text-center font-oswald"
          >
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="text-md font-medium text-white">{{ index + 1 + (currentPage - 1) * usersPerPage }}</div>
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

      <!-- Pagination Controls -->
      <div class="mt-4 flex justify-between">
        <button
          @click="prevPage"
          :disabled="currentPage === 1"
          class="px-4 py-2 bg-white text-gray-800 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <button
          @click="nextPage"
          :disabled="LastPage"
          class="px-4 py-2"
          :class="LastPage ? 'bg-gray-200 text-gray-800 opacity-50' : 'bg-color4 text-white'">
          Next
        </button>
      </div>
    </div>
  </div>
</template>
