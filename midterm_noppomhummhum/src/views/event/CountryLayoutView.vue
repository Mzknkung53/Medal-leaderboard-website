<script setup lang="ts">
import { onMounted, ref, watch, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useCountryStore } from '@/stores/countryStore';
import { useAuthStore } from '@/stores/auth';

// Store setup
const route = useRoute();
const countryStore = useCountryStore();
const authStore = useAuthStore();

// Computed property to check if user is logged in
const isLoggedIn = computed(() => !!authStore.token);

onMounted(() => {
  const code = parseInt(route.params.code as string);
  if (!isNaN(code)) {
    countryStore.fetchCountry(code);
  }
});

// Watch for route changes and reload the data
watch(
  () => parseInt(route.params.code as string),
  (newCode) => {
    if (!isNaN(newCode)) {
      countryStore.fetchCountry(newCode);
    }
  }
);
</script>

<template>
  <div v-if="countryStore.error">
    <h1>{{ countryStore.error }}</h1>
    <router-link to="/">Back to Home</router-link>
  </div>

  <div v-else-if="countryStore.country">
    <!-- Navigation Links Container -->
    <div class="flex items-center justify-center font-bebasNeue text-2xl font-normal gap-4">
      <router-link
        :class="[$route.name === 'country-detail' ? 'text-[#4C3BCF] hover:text-white' : 'text-white hover:text-[#4C3BCF]']"
        :to="{ name: 'country-detail' }"
      >
        Details
      </router-link>

      <div class="text-color4">|</div>

      <router-link
        :class="[$route.name === 'sport' ? 'text-[#4C3BCF] hover:text-white' : 'text-white hover:text-[#4C3BCF]']"
        :to="{ name: 'sport' }"
      >
        Sports
      </router-link>

      <!-- Show both the separator and the Cheer Up link only if the user is logged in -->
      <template v-if="isLoggedIn">
        <div class="text-color4">|</div>
        <router-link
          :class="[$route.name === 'cheerup' ? 'text-[#4C3BCF] hover:text-white' : 'text-white hover:text-[#4C3BCF]']"
          :to="{ name: 'cheerup', params: { code: route.params.code } }"
        >
          Cheer Up
        </router-link>
      </template>

      <template v-if="authStore.isAdmin">
        <div class="text-color4">|</div>
        <router-link
          :class="[$route.name === 'edit-country' ? 'text-[#4C3BCF] hover:text-white' : 'text-white hover:text-[#4C3BCF]']"
          :to="{ name: 'edit-country', params: { code: route.params.code } }"
        >
          Edit Country
        </router-link>
      </template>
    </div>

    <!-- Router View for Child Routes -->
    <router-view :country="countryStore.country"></router-view>
  </div>

  <div v-else>
    <p>Loading...</p>
  </div>
</template>
