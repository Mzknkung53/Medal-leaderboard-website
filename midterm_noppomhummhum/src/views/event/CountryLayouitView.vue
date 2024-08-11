<!-- CountryLayoutView.vue -->
<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import type { Result } from '@/types';
import OlympicService from '@/services/OlympicService';

const route = useRoute();
const country = ref<Result | null>(null);

function loadCountryData(code: string) {
  OlympicService.getOlympic()
    .then((response) => {
      const countryData = response.data.results.find(
        (item: Result) => item.country.code === code
      );
      country.value = countryData || null;
    })
    .catch((error) => {
      console.error('There was an error!', error);
    });
}

onMounted(() => {
  loadCountryData(route.params.code as string);
});

// Watch for route changes and reload the data
watch(
  () => route.params.code,
  (newCode) => {
    loadCountryData(newCode as string);
  }
);
</script>

<template>
  <div v-if="country">
    <div class="flex items-center justify-center m-5 text-lg ">
      <div class="">
        <router-link class="hover:text-white" :to="{ name: 'country-detail' }">Details</router-link>
        |
        <router-link class="hover:text-white" :to="{name: ''}">Sport</router-link>
      </div>
    </div>
    <router-view  :country="country"></router-view> <!-- Pass the country as a prop -->
  </div>
</template>

<style>
/* Add your styles here */
</style>
