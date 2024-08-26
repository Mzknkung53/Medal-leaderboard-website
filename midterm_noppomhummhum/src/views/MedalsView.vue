<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import type { Ref } from 'vue';
import type { Country } from '../types';  
import OlympicService from '../services/OlympicService';
import CountryCard from '@/components/CountryCard.vue';

const router = useRouter();
const olympic: Ref<Country[]> = ref([]);
const searchQuery = ref(''); 
const numberOfCountries = ref(0); 
const currentPage = ref(1);  
const itemsPerPage = 5;  
const LastPage = ref(false); 

onMounted(() => {
  loadCountries();
});

function loadCountries() {
  OlympicService.getCountries(itemsPerPage, currentPage.value)
    .then((response) => {
      olympic.value = response.data;
      numberOfCountries.value = olympic.value.length;
      
      if (numberOfCountries.value < itemsPerPage) {
        LastPage.value = true; 
      } else {
        LastPage.value = false;
      }

      console.log(olympic.value);
    })
    .catch((error) => {
      console.error('There was an error!', error);
    });
}

function nextPage() {
  if (!LastPage.value) {
    currentPage.value += 1;
    loadCountries();
    router.push(`/page${currentPage.value}`);
  }
}

function prevPage() {
  if (currentPage.value > 1) {
    currentPage.value -= 1;
    loadCountries();
    router.push(`/page${currentPage.value}`);
  }
}

const sortCountries = computed(() => {
  let sortCountry = olympic.value;

  if (searchQuery.value) {
      (country.country?.toLowerCase().includes(query)) ||
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(country =>
      (country.alpha2?.toLowerCase().includes(query))
    sortCountry = sortCountry.filter(country =>
      country.country?.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  }

  sortCountry.sort((a, b) => b.medals.gold - a.medals.gold);
  return sortCountry.slice(0, Math.min(numberOfCountries.value, sortCountry.length));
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
                  <img src="../assets/silver-medal.png" alt="silver medals" class="w-[24px]">
                </span>
                Silver
              </div>
              
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              <div class="flex items-center justify-center">
                <span>
                  <img src="../assets/bronze-medal.png" alt="bronze medals" class="w-[24px]">
                </span>
                Bronze
              </div>
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <CountryCard v-for="country in sortCountries" :key="country.country" :countryData="country" />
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
        :disabled="LastPage"
        class="px-4 py-2"
        :class="LastPage ? 'bg-gray-200 text-gray-800 cursor-not-allowed opacity-50' : 'bg-gray-800 text-white'"
      >
        Next
      </button>
    </div>
  </div>
</template>
