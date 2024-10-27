<script setup lang="ts">
import type { Username } from '@/types';
import { ref } from 'vue';
import UserService from '@/services/UserService';
import { useRouter } from 'vue-router';
import ImageUpload from '@/components/ImageUpload.vue';
import OlympicService from '@/services/OlympicService';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();

const user = ref<Username>({
  id: 0,
  firstname: '',
  lastname: '',
  username: '',
  email: '',
  roles: [],
  avatar: []
});

const router = useRouter();

function saveUser() {
  UserService.saveUser(user.value)
    .then((response) => {
      router.push({ name: 'profile', params: { id: authStore.currentUserId } });
    })
    .catch(() => {
      router.push({ name: 'network-error-view' });
    });
}
</script>

<template>
  <div class="flex justify-center items-center min-h-screen bg-gray-100">
    <div class="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
      <h1 class="text-2xl font-semibold text-gray-700 mb-6 text-center">Create User</h1>
      
      <form @submit.prevent="saveUser" class="space-y-6">
        <div>
          <h3 class="text-lg font-medium text-gray-600 mb-2">Upload Avatar</h3>
          <ImageUpload v-model="user.avatar" />
        </div>
        
        <button type="submit" class="w-full bg-green-500 text-white py-2 rounded-lg font-medium hover:bg-green-600 transition duration-300">
          Submit
        </button>
      </form>
    </div>
  </div>
</template>
