<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import ImageUpload from '@/components/ImageUpload.vue';
import OlympicService from '@/services/OlympicService';
import { useAuthStore } from '@/stores/auth';
import apiClient from '@/services/AxiosClient';

const authStore = useAuthStore();

const user = ref({
  id: 0,
  firstname: '',
  lastname: '',
  username: '',
  email: '',
  roles: [],
  avatar: [] // This should store avatar URLs or base64 strings
});

const router = useRouter();

// Fetch user data when the component mounts
function fetchUser() {
  const userId = authStore.currentUserId;
  OlympicService.getUser(userId).then((response) => {
    user.value = response.data;
  });
}

onMounted(() => {
  fetchUser();
});

// Save user data
function saveUser() {
  const userId = user.value.id;
  const userDTO = {
    avatar: user.value.avatar // Ensure this is an array or a suitable format
  };

  // Send PUT request to update the user's avatar
  apiClient.put(`/saveAvatar/${userId}`, userDTO)
    .then((response) => {
      console.log('Avatar updated successfully: ', response.data);

      // Store the avatar URL or base64 string in localStorage
      if (user.value.avatar.length > 0) {
        localStorage.setItem('userAvatar', user.value.avatar[0]); 
      }

      router.push('/profile/' + userId); // Redirect to the profile page
    })
    .catch(error => {
      console.error('Error updating avatar: ', error.response ? error.response.data : error.message);
    });
}
</script>

<template>
  <div class="flex justify-center items-center min-h-screen bg-gray-100">
    <div class="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
      <h1 class="text-2xl font-semibold text-gray-700 mb-6 text-center">Update Avatar</h1>
      
      <form @submit.prevent="saveUser" class="space-y-6">
        <div>
          <h3 class="text-lg font-medium text-gray-600 mb-2">Upload Avatar</h3>
          <ImageUpload v-model="user.avatar" /> <!-- Make sure this component updates the avatar -->
        </div>
        
        <button type="submit" class="w-full bg-green-500 text-white py-2 rounded-lg font-medium hover:bg-green-600 transition duration-300">
          Submit
        </button>
      </form>
    </div>
  </div>
</template>
