<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import type { Ref } from 'vue';
import type { Country } from '../types';  // Import the correct type
import OlympicService from '../services/OlympicService';
import CountryCard from '@/components/CountryCard.vue';

const olympic: Ref<Country[]> = ref([]);
const searchQuery = ref('');  // Variable to hold the search query
const numberOfCountries = ref(0); // Initialize with 0 until data is loaded

onMounted(() => {
  OlympicService.getCountries(15, 1)
    .then((response) => {
      olympic.value = response.data; // Ensure response.data is an array of Result
      numberOfCountries.value = olympic.value.length; // Update numberOfCountries with the fetched data length
      console.log(olympic.value);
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
      country.name?.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  }

  // Ensure the number of countries displayed does not exceed the total number of available countries
  return filtered.slice(0, Math.min(numberOfCountries.value, filtered.length));
});
</script>

<template>
  <div class="p-6">
    <div class="mb-4">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search countries..."
        class="w-full p-2 border border-gray-300 rounded-md shadow-sm"
      />
    </div>
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider text-center">
              Flag
            </th>
            <th class="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
              Country
            </th>
            <th class="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
              <div class="flex items-center justify-center">
                <span>
                  <img src="../assets/gold-medal.png" alt="gold medals" class="w-[24px]">
                </span>
                Gold
              </div>
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              <div class="flex items-center justify-center">
                <span>
                  <img src="../assets/silver-medal.png" alt="gold medals" class="w-[24px]">
                </span>
                Silver
              </div>
              
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              <div class="flex items-center justify-center">
                <span>
                  <img src="../assets/bronze-medal.png" alt="gold medals" class="w-[24px]">
                </span>
                Bronze
              </div>
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <CountryCard v-for="country in filteredCountries" :key="country.code" :countryData="country" />
        </tbody>
      </table>
    </div>
  </div>
</template>
