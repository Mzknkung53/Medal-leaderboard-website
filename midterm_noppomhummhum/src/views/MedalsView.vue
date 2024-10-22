<script setup lang="ts">
import { onMounted, ref, computed, watch } from 'vue';
import { useRouter } from 'vue-router';
import type { Ref } from 'vue';
import type { Country } from '../types';
import OlympicService from '../services/OlympicService';
import CountryCard from '@/components/CountryCard.vue';
import NetworkError from '@/components/NetworkError.vue';

const router = useRouter();
const olympic: Ref<Country[]> = ref([]);
const searchQuery = ref('');
const numberOfCountries = ref(0);
const currentPage = ref(1);
const itemsPerPage = ref(5); 
const LastPage = ref(false);
const networkError = ref(false);

onMounted(() => {
  const pageFromQuery = router.currentRoute.value.query.page;
  if (pageFromQuery) {
    currentPage.value = parseInt(pageFromQuery as string);
  }
  loadCountries();
});

function loadCountries() {
  networkError.value = false;
  OlympicService.getCountries()
    .then((response) => {
      olympic.value = response.data;
      const totalCount = response.headers['x-total-count'];
      // Ensure we parse and store the total count correctly
      if (totalCount) {
        numberOfCountries.value = parseInt(totalCount, 10);
        console.log("Total countries available:", numberOfCountries.value); // Debugging: Log total count
      } else {
        console.error('x-total-count header is missing or invalid');
        numberOfCountries.value = 0;
      }

      // Calculate LastPage based on total countries and items per page
      LastPage.value = (currentPage.value * itemsPerPage) >= numberOfCountries.value;
      
      console.log("Countries fetched:", olympic.value.length); // Debugging: Track fetched data
      console.log("LastPage value:", LastPage.value); // Debugging: Track LastPage state
    })
    .catch((error) => {
      console.error('There was an error!', error);
      networkError.value = true;
    });
}


const totalPages = computed(() => {
  return Math.ceil(numberOfCountries.value / itemsPerPage);
});

function nextPage() {
  if (!LastPage.value) {
    currentPage.value += 1;
    loadCountries();
    router.push({ path: `/page${currentPage.value}`, query: { page: currentPage.value } });
  }
}


function prevPage() {
  if (currentPage.value > 1) {
    currentPage.value -= 1;
    loadCountries();
    router.push({ path: `/page${currentPage.value}`, query: { page: currentPage.value } });
  }
}


const sortCountries = computed(() => {
  let sortCountry = olympic.value;

  if (searchQuery.value) {
    sortCountry = sortCountry.filter(country =>
      country.countryName?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      country.countryCode?.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  }

  // Sort based on the total gold medals
  sortCountry.sort((a, b) => getMedalCount(b, 'GOLD') - getMedalCount(a, 'GOLD'));
  sortCountry.sort((a, b) => b.sportMedals.goldMedalCount - a.sportMedals.goldMedalCount);

  // Paginate the data using currentPage and itemsPerPage
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return sortCountry.slice(start, end);
});


</script>


<template>
  <div class="p-6 m-6">
    <div v-if="networkError">
      <NetworkError />
    </div>
    <div v-else class="overflow-x-auto">
      <!-- Items per page dropdown -->
      <div class="flex justify-between items-center mb-4">
        <label for="itemsPerPage" class="text-white text-xl">Countries per page:</label>
        <select id="itemsPerPage" v-model="itemsPerPage" class="px-4 py-2 rounded">
          <option v-for="num in [5, 10, 15]" :key="num" :value="num">{{ num }}</option>
        </select>
      </div>

      <!-- Your table and pagination code here -->
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-transparent font-bebasNeue">
          <tr>
            <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider text-center">No.</th>
            <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider text-center">Flag</th>
            <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider">Country</th>
            <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider">
              <div class="flex items-center justify-center">
                <span><img src="../assets/gold-medal.png" alt="gold medals" class="w-[24px]"></span>
                Gold
              </div>
            </th>
            <th class="px-6 py-3 text-left text-xl font-medium text-white uppercase tracking-wider">
              <div class="flex items-center justify-center">
                <span><img src="../assets/silver-medal.png" alt="silver medals" class="w-[24px]"></span>
                Silver
              </div>
            </th>
            <th class="px-6 py-3 text-left text-xl font-medium text-white uppercase tracking-wider">
              <div class="flex items-center justify-center">
                <span><img src="../assets/bronze-medal.png" alt="bronze medals" class="w-[24px]"></span>
                Bronze
              </div>
            </th>
          </tr>
        </thead>
        <tbody class="bg-transparent divide-y divide-gray-200">
          <CountryCard  
            v-for="(country, index) in sortCountries" 
            :key="country.countryName" 
            :no="(currentPage - 1) * itemsPerPage + index + 1" 
            :countryData="country" 
          />
        </tbody>
      </table>
    </div>
    <div v-if="!networkError" class="mt-4 flex justify-between">
      <button 
        @click="prevPage"
        :disabled="currentPage === 1"
        class="px-4 py-2 bg-white text-gray-800 rounded disabled:opacity-50"
      >
        Prev
      </button>
      <button 
        @click="nextPage"
        :disabled="currentPage === totalPages"
        class="px-4 py-2"
        :class="LastPage ? 'bg-gray-200 rounded-lg text-gray-800 cursor-not-allowed opacity-50' : 'bg-color4 rounded-lg text-white'"
      >
        Next
      </button>
    </div>
  </div>
</template>
