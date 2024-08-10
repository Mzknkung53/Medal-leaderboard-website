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


<template>
  <div class="p-6 min-h-screen">
    <!-- Search Forms -->
    <div class="flex justify-center mb-6 space-x-6">
      <form @submit.prevent="countrysubmit" class="flex items-center space-x-2 bg-white p-2 rounded-lg shadow-md text-gray-700">
        <input 
          class="rounded-md border border-gray-300 p-2 w-full max-w-xs"
          type="text" 
          id="inputData1"
          v-model="searchQuery" 
          placeholder="Country" 
          required
        />
      </form>

      <form @submit.prevent="numberofcountry" class="flex items-center space-x-2 bg-white p-2 rounded-lg shadow-md text-gray-700">
        <input 
          class="rounded-md border border-gray-300 p-2 w-full max-w-xs"
          type="number" 
          id="inputData2" 
          v-model.number="numberOfCountries" 
          placeholder="Number of Countries" 
          required
        />
      </form>
    </div>

    <!-- Country Cards -->
    <div class="flex justify-center flex-wrap gap-3">
      <CountryCard
        v-for="country in filteredCountries"
        :key="country.organisation.code"
        :country="country"
        class="w-full sm:w-1/2 md:w-1/3 lg:w-1/5 p-3"
      />
    </div>
  </div>
</template>