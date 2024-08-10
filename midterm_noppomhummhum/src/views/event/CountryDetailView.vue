<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import type { Result } from '@/types'; // Updated to use Result type
import OlympicService from '@/services/OlympicService';

const route = useRoute();
const country = ref<Result | null>(null); // Updated to use Result type

onMounted(() => {
  const code = route.params.code as string;

  OlympicService.getOlympic()
    .then((response) => {
      const countryData = response.data.results.find(
        (item: Result) => item.country.code === code // Updated to match the new structure
      );
      country.value = countryData;
    })
    .catch((error) => {
      console.error('There was an error!', error);
    });
});
</script>
<template>
    <div>
      <h1>Country Detail Page</h1>
      <h1>{{ country?.country.name }}</h1> <!-- Updated to display the country's name -->
      <p>Gold: {{ country?.medals.gold }}</p> <!-- Updated to use medals.gold -->
      <p>Silver: {{ country?.medals.silver }}</p> <!-- Updated to use medals.silver -->
      <p>Bronze: {{ country?.medals.bronze }}</p> <!-- Updated to use medals.bronze -->
      <p>Total: {{ country?.medals.total }}</p> <!-- Updated to use medals.total -->
    </div>
  </template>
  