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
  <div>
    <h1>Country Detail Page</h1>
    <h1>{{ country?.country.name }}</h1>
    <p>Gold: {{ country?.medals.gold }}</p>
    <p>Silver: {{ country?.medals.silver }}</p>
    <p>Bronze: {{ country?.medals.bronze }}</p>
    <p>Total: {{ country?.medals.total }}</p>
  </div>
</template>
