<script setup lang="ts">
import type { Country } from '@/types';
import { useRouter } from 'vue-router';

const props = defineProps<{
  countryData: Country;
}>();

const router = useRouter()

function goToCountryDetail() {
  router.push({name: 'country-detail', params: { code: props.countryData.name }})
}

</script>

<template>
  <div v-if="countryData" class="event-card text-center w-[300px] m-[5px]">
    <div
      class="cursor-pointer border-4 border-color4 p-6 bg-color2 hover:scale-105 hover:shadow-lg transition-transform duration-300 rounded-lg"
      @click="goToCountryDetail"
    >
      <div class="flex items-center gap-3 justify-center">
        <h2 class="text-xl font-bold">{{ countryData.name }}</h2> <!-- Display country name -->
      </div>
      <p class="mt-2">
        Gold: {{ countryData.medals.gold }},
        Silver: {{ countryData.medals.silver }}, 
        Bronze: {{ countryData.medals.bronze }}
      </p>
    </div>
  </div>
  <div v-else>
    <p>No data available.</p>
  </div>
</template>
