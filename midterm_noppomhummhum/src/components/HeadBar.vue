<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';
import defaultAvatar from '@/assets/user-avatar.png';

const authStore = useAuthStore();
const router = useRouter();

const token = localStorage.getItem('token')
const user = localStorage.getItem('user')
if (token && user) {
  authStore.reload(token, JSON.parse(user))
} else {
  authStore.logout()
}

const handleLogout = () => {
  authStore.logout(); // Call the logout method from the store
  router.push({ name: 'login' }); // Redirect to the login page if needed
};
</script>

<template>
  <nav class="bg-gradient-to-t from-color1 to-color4 p-6 h-full">
    <div class="text-white font-bold text-m">
      <div class="flex justify-between items-center h-full">
        <RouterLink 
          class="inline-flex items-center py-2 px-4 rounded-lg transition-colors duration-300"
          :to="{ name: 'medals-view' }"
        >
          <img src="../assets/olympic.png" alt="Medals Icon" class="w-[100px] object-contain" />
          <p class="ml-5 font-newAmsterdam text-3xl font-normal">OYMPIC CHART</p>
        </RouterLink>
        <div>
          <ul v-if="!authStore.currentUserName" class="flex navbar-nav ml-auto">
            <li class="nav-item px-2">
              <RouterLink :to="{name: 'register'}">
                <p class="pr-5 font-newAmsterdam text-xl font-normal">Register</p>
              </RouterLink>
            </li>
            <li class="nav-item px-2">
              <RouterLink :to="{name: 'login'}">
                <p class="pr-5 font-newAmsterdam text-xl font-normal">Login</p>
              </RouterLink>
            </li>
            <li class="nav-item px-2">
              <RouterLink :to="{name: 'about-us-page'}">
                <p class="pr-5 font-newAmsterdam text-xl font-normal">About Us</p>
              </RouterLink>
            </li>
          </ul>
          <ul v-if="authStore.currentUserName" class="flex items-center justify-center navbar-nav ml-auto">
            <li v-if="authStore.isAdmin" class="nav-item px-2">
              <RouterLink :to="{name: 'user-page-view'}">
                <p class="pr-5 font-newAmsterdam text-xl font-normal">{{ authStore.currentUserName }}</p>
              </RouterLink>
            </li>
            <li v-else class="nav-item px-2">
              <RouterLink :to="{name: 'profile', params: {id: authStore.currentUserId}}" class="flex justify-center items-center space-x-2">
                <span>
                  <img v-if="authStore.currentUserAvatar" :src="authStore.currentUserAvatar" alt="" class="rounded-full w-8 h-8 object-cover" />
                  <img v-else :src="defaultAvatar" alt="" class="rounded-full w-8 h-8 object-cover">
                </span>
                <p class="pr-5 font-newAmsterdam text-xl font-normal">{{ authStore.currentUserName }}</p>
              </RouterLink>
            </li>
            <li class="nav-item px-2">
              <RouterLink @click.prevent="handleLogout" :to="{name: 'login'}">
                <p class="pr-5 font-newAmsterdam text-xl font-normal">Log Out</p>
              </RouterLink>
            </li>
            <li class="nav-item px-2">
              <RouterLink :to="{name: 'about-us-page'}">
                <p class="pr-5 font-newAmsterdam text-xl font-normal">About Us</p>
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>
      <div class="flex justify-center mt-6 space-x-6">

      </div>
    </div>
  </nav>
</template>

