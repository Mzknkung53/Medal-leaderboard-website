<script setup lang="ts">
import type { Result } from '@/types';
import { useRouter } from 'vue-router';

const props = defineProps<{
  country: Result; // Updated to use Result type
}>();

const router = useRouter();

function goToCountryDetail() {
  router.push({ name: 'country-detail', params: { code: props.country.country.code } }); // Updated to match the new type structure
  console.log('pushed');
}
</script>


<template>
  <div class="text-center w-full p-3">
    <div
      class="ursor-pointer border-4 border-color4 p-6 bg-color2 hover:scale-105 hover:shadow-lg transition-transform duration-300 rounded-lg"
      @click="goToCountryDetail"
    >
      <h2 class="text-xl font-bold mb-4">{{ country.country.name }}</h2> <!-- Updated to use country.name -->
      <p class="mt-2">
        Gold: {{ country.medals.gold }},  <!-- Updated to use medals.gold -->
        Silver: {{ country.medals.silver }},  <!-- Updated to use medals.silver -->
        Bronze: {{ country.medals.bronze }}
        <span class="block mt-2">Total: {{ country.medals.total }}</span> <!-- Updated to use medals.total -->
      </p>
    </div>
  </div>
</template>

