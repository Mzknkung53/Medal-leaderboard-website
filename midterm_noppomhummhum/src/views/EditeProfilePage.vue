<script setup lang="ts">
// EditProfile.vue
import { ref, onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth';
import axios from 'axios';
import { useRouter } from 'vue-router';
import OlympicService from '@/services/OlympicService';
import type { Username } from '@/types';

const router = useRouter();
const authStore = useAuthStore();
const username = ref('');
const email = ref('');
const user = ref<Username | null>(null);

// Fetch user data
function handleFetchUser() {
    OlympicService.getUser(authStore.currentUserName)
        .then((response) => {
            console.log('User data fetched:', response.data); // Debugging line
            user.value = response.data; // Assuming response.data is a single user object
            
            // Set username and email after fetching the user data
            if (user.value) {
                username.value = user.value.username; // Set the username
                email.value = user.value.email;       // Set the email
            }
        })
        .catch((error) => {
            console.log('Error: ', error);
        });
}

// Fetch user data on component mount
onMounted(() => {
    handleFetchUser();
});

// Function to update user profile
const updateProfile = async () => {
    try {
        const updatedUserData = {
            username: username.value, // Use the updated value from input
            email: email.value,       // Use the updated value from input
        };

        // Make sure the endpoint is correct
        await axios.put(`http://localhost:8080/updateUser/${user.value?.id}`, updatedUserData);
        alert('Profile updated successfully!');
        router.push('/profile'); // Redirect after successful update
    } catch (error) {
        console.error('Failed to update profile:', error);
        alert('An error occurred while updating the profile.');
    }
};
</script>

<template>
  <div class="max-w-4xl mx-auto p-8 bg-white shadow-md rounded-md">
    <h1 class="text-2xl font-bold mb-6">Edit Profile</h1>
    <form @submit.prevent="updateProfile">
      <div class="mb-4">
        <label class="block text-gray-700 font-medium mb-2" for="username">Username</label>
        <input
          v-model="username" 
          type="text"
          id="username"
          class="w-full px-3 py-2 border rounded-md"
          required
        />
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 font-medium mb-2" for="email">Email</label>
        <input
          v-model="email" 
          type="email"
          id="email"
          class="w-full px-3 py-2 border rounded-md"
          required
        />
      </div>

      <button type="submit" class="mt-4 px-6 py-2 bg-green-500 text-white rounded-md">
        SAVE
      </button>
    </form>
  </div>
</template>
