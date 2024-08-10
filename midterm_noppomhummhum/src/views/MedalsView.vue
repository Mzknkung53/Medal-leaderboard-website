<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import type { Ref } from 'vue';
import type { Result } from '../types';
import OlympicService from '../services/OlympicService';
import CountryCard from '@/components/CountryCard.vue';

const olympic: Ref<Result[]> = ref([]);
const searchQuery = ref(''); // Variable to hold the search query
const numberOfCountries = ref(0); // Initialize with 0 until data is loaded

onMounted(() => {
  OlympicService.getOlympic()
    .then((response) => {
      const aggregatedData = aggregateByCountry(response.data.results); // Updated to use Result[]
      olympic.value = aggregatedData;
      numberOfCountries.value = olympic.value.length; // Set the number of countries after data is loaded
    })
    .catch((error) => {
      console.error('There was an error!', error);
    });
});

function aggregateByCountry(data: Result[]): Result[] {
  const countryMap: Record<string, Result> = {};

  data.forEach((item) => {
    const countryKey = item.country.name;

    if (!countryMap[countryKey]) {
      countryMap[countryKey] = { ...item };
    } else {
      countryMap[countryKey].medals.gold += item.medals.gold;
      countryMap[countryKey].medals.silver += item.medals.silver;
      countryMap[countryKey].medals.bronze += item.medals.bronze;
      countryMap[countryKey].medals.total += item.medals.total;
    }
  });

  return Object.values(countryMap).sort((a, b) => b.medals.gold - a.medals.gold);
}

// Computed property to filter countries based on search query and number of countries
const filteredCountries = computed(() => {
  let filtered = olympic.value;

  if (searchQuery.value) {
    filtered = filtered.filter(country =>
      country.country.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  }

  return filtered.slice(0, numberOfCountries.value);
});

function handleSearchSubmit() {
  // Filtering is handled automatically by the computed property
}

function handleNumberOfCountriesSubmit() {
  // Limiting the number of displayed countries is handled automatically by the computed property
}
</script>


<template>
  <div class="p-6 min-h-screen">
    <!-- Search Forms -->
    <div class="flex justify-center mb-6 space-x-6">
      <form @submit.prevent="handleSearchSubmit" class="flex items-center space-x-2 bg-white p-2 rounded-lg shadow-md text-gray-700">
        <input 
          class="rounded-md border border-gray-300 p-2 w-full max-w-xs"
          type="text" 
          id="inputData1"
          v-model="searchQuery" 
          placeholder="Country" 
          required
        />
      </form>

      <form @submit.prevent="handleNumberOfCountriesSubmit" class="flex items-center space-x-2 bg-white p-2 rounded-lg shadow-md text-gray-700">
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
        :key="country.country.code" 
        :country="country"
        class="w-full sm:w-1/2 md:w-1/3 lg:w-1/5 p-3"
      />
    </div>
  </div>
</template>
