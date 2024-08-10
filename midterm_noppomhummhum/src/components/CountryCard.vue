<script setup lang="ts">
import type { Result } from '@/types';
import { useRouter } from 'vue-router';

const props = defineProps<{
  country: Result;
}>();

const router = useRouter();

function goToCountryDetail() {
  router.push({ name: 'country-detail', params: { code: props.country.country.code } }); // Updated to use the country code
}
</script>

<template>
  <div class="event-card text-center w-[300px] m-[5px]">
    <div
      class="ursor-pointer border-4 border-color4 p-6 bg-color2 hover:scale-105 hover:shadow-lg transition-transform duration-300 rounded-lg"
      @click="goToCountryDetail"
    >
      <h2 class="text-xl font-bold mb-4">{{ country.country.name }}</h2> <!-- Display country name -->
      <p class="mt-2">
        Gold: {{ country.medals.gold }}, 
        Silver: {{ country.medals.silver }}, 
        Bronze: {{ country.medals.bronze }}
        <span class="block mt-2">Total: {{ country.medals.total }}</span>
      </p>
    </div>
  </div>
</template>
