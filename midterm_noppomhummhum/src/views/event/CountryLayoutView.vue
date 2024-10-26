<!-- CountryLayoutView.vue -->
<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import type { Country } from '@/types';
import OlympicService from '@/services/OlympicService';
import { useCountryStore } from '@/stores/countryStore';
import { useAuthStore } from '@/stores/auth';

const route = useRoute();
const countryStore = useCountryStore();
const authStore = useAuthStore()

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
    <!-- Optionally provide a back button or link to home -->
    <router-link to="/">Back to Home</router-link>
  </div>
  <div v-else-if="countryStore.country">
    <div class="flex items-center justify-center font-bebasNeue text-2xl font-normal">
      <div class="flex gap-3 justify-center items-center">
        <router-link
          :class="[$route.name === 'country-detail' ? 'text-[#4C3BCF] hover:text-white' : 'text-white hover:text-[#4C3BCF]']"
          :to="{ name: 'country-detail' }"
        >Details</router-link>
        <div class="text-color4">|</div>
        <router-link
          :class="[$route.name === 'sport' ? 'text-[#4C3BCF] hover:text-white' : 'text-white hover:text-[#4C3BCF]']"
          :to="{ name: 'sport' }"
        >Sports</router-link>
        <div class="text-color4">|</div>
        <router-link
          :class="[$route.name === 'cheerup' ? 'text-[#4C3BCF] hover:text-white' : 'text-white hover:text-[#4C3BCF]']"
          :to="{ name: 'cheerup', params: { code: route.params.code } }"
        >Cheer Up</router-link>

        <span v-if="authStore.isAdmin">
          <div class="text-color4">|</div>
          <router-link
            :class="[$route.name === 'edit-country' ? 'text-[#4C3BCF] hover:text-white' : 'text-white hover:text-[#4C3BCF]']"
            :to="{ name: 'edit-country', params: { code: route.params.code } }"
          >Edit Country</router-link>
        </span>
      </div>
    </div>
    <router-view :country="countryStore.country"></router-view> <!-- Pass the country as a prop -->
  </div>
  <div v-else>
    <p>Loading...</p>
  </div>
</template>
