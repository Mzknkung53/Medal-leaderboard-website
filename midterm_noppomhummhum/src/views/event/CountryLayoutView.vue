// CountryLayoutView.vue
<script setup lang="ts">
import { onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useCountryStore } from '@/stores/countryStore.ts';

const route = useRoute();
const countryStore = useCountryStore();

// onMounted lifecycle hook to fetch data when the component is first mounted
onMounted(() => {
  const code = parseInt(route.params.code as string) ;
  if (code) {
    countryStore.fetchCountry(code);
  }
});

// Watch for route changes and reload the data
watch(
  () => parseInt(route.params.code as string),
  (newCode) => {
    if (newCode) {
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
    <div class="flex items-center justify-center m-5 font-bebasNeue text-2xl font-normal">
      <div class="flex gap-3">
        <router-link class="text-white hover:text-color-4" :to="{ name: 'country-detail' }">Details</router-link>
        <div class="text-color4">|</div>
        <router-link class="hover:text-white" :to="{ name: 'cheerup', params: { code: route.params.code } }">Cheer Up</router-link>
      </div>
    </div>
    <router-view :country="countryStore.country"></router-view> <!-- Pass the country as a prop -->
  </div>
  <div v-else>
    <p>Loading...</p>
  </div>
</template>
