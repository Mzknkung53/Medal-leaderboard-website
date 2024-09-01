<!-- CountryLayoutView.vue -->
<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import type { Country } from '@/types';
import OlympicService from '@/services/OlympicService';

const route = useRoute();
const country = ref<Country | null>(null);

function loadCountryData(id: number) {
  OlympicService.getCountrieById(id)
    .then((response) => {
      country.value = response.data
    })
    .catch((error) => {
      console.error('There was an error!', error);
    });
}

// Helper function to safely parse the route parameter
function getIdFromRouteParam(param: string | string[]): number | null {
  if (typeof param === 'string') {
    const parsedId = parseInt(param, 10);
    return isNaN(parsedId) ? null : parsedId;
  }
  return null;
}

onMounted(() => {
  const id = getIdFromRouteParam(route.params.code);
  if (id !== null) {
    loadCountryData(id);
  }
});

// Watch for route changes and reload the data
watch(
  () => route.params.code,
  (newCode) => {
    const id = getIdFromRouteParam(newCode);
    if (id !== null) {
      loadCountryData(id);
    }
  }
)
</script>

<!-- CountryLayoutView.vue -->
<template>
  <div v-if="country">
    <div class="flex items-center justify-center m-5 font-bebasNeue text-2xl font-normal">
      <div class="flex gap-3">
        <router-link 
          :class="[$route.name === 'country-detail' ? 'text-[#4C3BCF] hover:text-white' : 'text-white hover:text-white']" 
          :to="{ name: 'country-detail' }">Details</router-link>
        <div class="text-color4">|</div>
        <router-link 
          :class="[$route.name === 'sport' ? 'text-[#4C3BCF] hover:text-white' : 'text-white hover:text-white']" 
          :to="{ name: 'sport', params: { code: $route.params.code } }">Sport</router-link>
        <div class="text-color4">|</div>
        <router-link 
          :class="[$route.name === 'cheerup' ? 'text-[#4C3BCF] hover:text-white' : 'text-white hover:text-white']" 
          :to="{ name: 'cheerup', params: { code: $route.params.code } }">Cheer Up</router-link>
      </div>
    </div>
    <router-view :country="country"></router-view> <!-- Pass the country as a prop -->
  </div>
</template>

