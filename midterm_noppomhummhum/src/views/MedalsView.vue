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
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Flag
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Country
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Gold
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Silver
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Bronze
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="country in filteredCountries" :key="country.code" class="hover:bg-gray-100 cursor-pointer">
            <td class=" px-6 py-4 ">
              <img :src="`https://flagsapi.com/${country.code || 'default'}/flat/64.png`" alt="Flag of {{ country.name }}" class="w-12 h-8 object-contain">
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="text-sm font-medium text-gray-900">{{ country.name }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="text-sm text-gray-500">{{ country.medals.gold }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="text-sm text-gray-500">{{ country.medals.silver }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="text-sm text-gray-500">{{ country.medals.bronze }}</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
