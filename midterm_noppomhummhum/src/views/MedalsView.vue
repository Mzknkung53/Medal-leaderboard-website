<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import type { Ref } from 'vue';
import type { Country } from '../types';  // Import the correct type
import OlympicService from '../services/OlympicService';

const olympic: Ref<Country[]> = ref([]);
const searchQuery = ref('');  // Variable to hold the search query
const numberOfCountries = ref(0); // Initialize with 0 until data is loaded

onMounted(() => {
  OlympicService.getCountries(15, 1)
    .then((response) => {
      olympic.value = response.data; // Ensure response.data is an array of Result
      numberOfCountries.value = olympic.value.length; // Update numberOfCountries with the fetched data length
      console.log(olympic.value)
    })
    .catch((error) => {
      console.error('There was an error!', error);
    });
});

// Computed property to filter countries based on search query and number of countries
const filteredCountries = computed(() => {
  let filtered = olympic.value;

  if (searchQuery.value) {
    filtered = filtered.filter(country =>
      country?.countryName?.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  }

  // Ensure the number of countries displayed does not exceed the total number of available countries
  return filtered.slice(0, Math.min(numberOfCountries.value, filtered.length));
});
</script>


<template>
  <div>
    <div class="search-bar">
      <input v-model="searchQuery" type="text" placeholder="Search countries" />
    </div>

    <div class="country-list">
      <div v-for="country in filteredCountries" :key="country?.countryName" class="event-card text-center w-[300px] m-[5px]">
        <div class="flex items-center gap-3 justify-center">
          <img v-if="country?.Alpha2" :src="`https://flagsapi.com/${country?.Alpha2}/flat/64.png`" :alt="`Flag of ${country?.countryName}`" />
          <h2 class="text-xl font-bold">{{ country?.countryName || 'Unknown Country' }}</h2>
        </div>
      </div>
    </div>
  </div>
</template>

