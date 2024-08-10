<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { Ref } from 'vue';
import type { Result } from '../types';
import OlympicService from '../services/OlympicService';
import CountryCard from '@/components/CountryCard.vue';

const olympic: Ref<Result[]> = ref([]); // Updated to use Result[] type

onMounted(() => {
  OlympicService.getOlympic()
    .then((response) => {
      const aggregatedData = response.data.results; // Adjusted to match the structure
      olympic.value = aggregatedData;
    })
    .catch((error) => {
      console.error('There was an error!', error);
    });
});
</script>


<template>
  <div class="country-container flex justify-center items-center flex-col">
    <CountryCard
      v-for="country in olympic"
      :key="country.country.code" 
      :country="country"
    />
  </div>
</template>


<style scoped>
.event-container {
  display: flex;
  justify-content: center; 
  align-items: center;     
  flex-direction: column;  
  min-height: 100vh;       
}
</style>
