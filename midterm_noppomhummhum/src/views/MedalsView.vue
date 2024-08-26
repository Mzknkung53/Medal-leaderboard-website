<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import type { Ref } from 'vue';
import type { Country } from '../types';  
import OlympicService from '../services/OlympicService';

const router = useRouter();
const olympic: Ref<Country[]> = ref([]);
const searchQuery = ref(''); 
const numberOfCountries = ref(0); 
const currentPage = ref(1);  // Track the current page
const itemsPerPage = 15;  // Define the number of items per page

onMounted(() => {
  loadCountries();
});

function loadCountries() {
  OlympicService.getCountries(itemsPerPage, currentPage.value)
    .then((response) => {
      olympic.value = response.data;
      numberOfCountries.value = olympic.value.length;
      console.log(olympic.value);
    })
    .catch((error) => {
      console.error('There was an error!', error);
    });
}

function nextPage() {
  currentPage.value += 1;
  loadCountries();
  router.push(`/page${currentPage.value}`);
}

function prevPage() {
  if (currentPage.value > 1) {
    currentPage.value -= 1;
    loadCountries();
    router.push(`/page${currentPage.value}`);
  }
}

const filteredCountries = computed(() => {
  let filtered = olympic.value;

  if (searchQuery.value) {
    filtered = filtered.filter(country =>
      country.name?.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  }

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
    
    <!-- Pagination Buttons -->
    <div class="mt-4 flex justify-between">
      <button 
        @click="prevPage"
        :disabled="currentPage === 1"
        class="px-4 py-2 bg-gray-200 text-gray-800 rounded disabled:opacity-50"
      >
        Prev
      </button>
      <button 
        @click="nextPage"
        class="px-4 py-2 bg-gray-800 text-white rounded"
      >
        Next
      </button>
    </div>
  </div>
</template>

