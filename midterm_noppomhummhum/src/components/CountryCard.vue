<script setup lang="ts">
import type { Result } from '@/types';
import { useRouter } from 'vue-router';

const props = defineProps<{
  country: Result;
}>();

const router = useRouter();

function goToCountryDetail() {
  router.push({ name: 'country-detail', params: { code: props.country.country.countryName } }); // Updated to use the country code
}
</script>

<template>
  <div class="event-card text-center w-[300px] m-[5px]">
    <div
      class="cursor-pointer border-4 border-color4 p-6 bg-color2 hover:scale-105 hover:shadow-lg transition-transform duration-300 rounded-lg"
      @click="goToCountryDetail"
    >
      <div class="flex items-center gap-3 justify-center">
        <img :src="`https://flagsapi.com/${country.country.Alpha2}/flat/64.png`" alt="Flag of {{ country.country.countryName }}">
        <h2 class="text-xl font-bold">{{ country.country.countryName }}</h2> <!-- Display country name -->
      </div>
      <!-- <p class="mt-2">
        Gold: {{ country.medal.gold }}, 
        Silver: {{ country.medals.silver }}, 
        Bronze: {{ country.medals.bronze }}
        <span class="block mt-2">Total: {{ country.medals.total }}</span>
      </p> -->
    </div>
  </div>
</template>