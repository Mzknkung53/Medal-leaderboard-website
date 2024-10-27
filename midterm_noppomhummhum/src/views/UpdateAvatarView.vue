<script setup lang="ts">
import type { Username } from '@/types';
import { ref } from 'vue';
import UserService from '@/services/UserService'; // Assuming the service can handle 'Username'
import { useRouter } from 'vue-router'
import ImageUpload from '@/components/ImageUpload.vue';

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
  UserService.saveUser(user.value) // Ensure this function exists in your service
    .then((response) => {
      router.push({ name: 'user-profile', params: { id: response.data.id } });
    })
    .catch(() => {
      router.push({ name: 'network-error-view' });
    });
}
</script>

<template>
  <div class="form-container">
    <h1>Create User</h1>
    <form @submit.prevent="saveUser" class="user-form">

      <div>
        <h3>Upload Avatar</h3>
        <ImageUpload v-model="user.avatar" />
      </div>

      <button class="button" type="submit">Submit</button>
    </form>
  </div>
</template>
