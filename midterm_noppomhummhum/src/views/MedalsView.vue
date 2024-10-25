<script setup lang="ts">
import { onMounted, ref, computed, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import type { Ref } from 'vue';
import type { Country } from '../types';
import OlympicService from '../services/OlympicService';
import CountryCard from '@/components/CountryCard.vue';
import NetworkError from '@/components/NetworkError.vue';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const route = useRoute();

const authStore = useAuthStore()
const allCountries: Ref<Country[]> = ref([]);
const searchQuery = ref<string>(route.query.search || '');
const currentPage = ref<number>(parseInt(route.query.page as string) || 1);
const itemsPerPage = ref<number>(parseInt(route.query.itemsPerPage as string) || 5);

const numberOfCountries = ref(0);
const LastPage = ref(false);
const networkError = ref(false);

onMounted(() => {
  loadAllCountries();
});

function loadAllCountries() {
  networkError.value = false;
  OlympicService.getAllCountries()
    .then((response) => {
      allCountries.value = response.data;
      numberOfCountries.value = allCountries.value.length;
      loadCountries();
    })
    .catch((error) => {
      console.error('There was an error!', error);
      networkError.value = true;
    });
}

function loadCountries() {
  networkError.value = false;

  let filteredCountries = allCountries.value.filter(country =>
    country.countryName?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    country.countryCode?.toLowerCase().includes(searchQuery.value.toLowerCase())
  );

  filteredCountries.sort((a, b) => totalGoldMedals(b) - totalGoldMedals(a));

  numberOfCountries.value = filteredCountries.length;
  LastPage.value = (currentPage.value * itemsPerPage.value) >= numberOfCountries.value;

  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return filteredCountries.slice(start, end);
}

const totalGoldMedals = (country: Country) => {
  return country.sportMedals?.reduce((total, medal) => total + medal.goldMedalCount, 0) || 0;
};

function nextPage() {
  if (!LastPage.value) {
    currentPage.value += 1;
    updateQueryParams();
    loadCountries();
  }
}

function prevPage() {
  if (currentPage.value > 1) {
    currentPage.value -= 1;
    updateQueryParams();
    loadCountries();
  }
}

function updateQueryParams() {
  router.push({
    path: '/',
    query: {
      page: currentPage.value.toString(),
      search: searchQuery.value,
      itemsPerPage: itemsPerPage.value.toString(),
    },
  });
}

watch([searchQuery, currentPage, itemsPerPage], () => {
  updateQueryParams();
  loadCountries();
});

// Navigate to the Add Country page or open a form
function goToAddCountry() {
  router.push({ path: '/add-country' }); // Or open a modal if you prefer
}
</script>


<template>
  <div class="p-6 m-6">
    <div v-if="networkError">
      <NetworkError />
    </div>
    <div v-else class="overflow-x-auto">
      <!-- Items per page dropdown and Add button -->
      <div class="flex justify-between items-center mb-4">
        <div class="flex items-center space-x-4">
          <label for="itemsPerPage" class="text-white text-xl">Countries per page:</label>
          <select
            id="itemsPerPage"
            @change="loadCountries"
            v-model="itemsPerPage"
            class="px-4 py-2 rounded"
          >
            <option :value="5">5</option>
            <option :value="10">10</option>
            <option :value="20">20</option>
          </select>
        </div>

        <!-- Add Country Button -->
        <span v-if="authStore.isAdmin">
          <button
            @click="goToAddCountry"
            class="px-4 py-2 bg-color4 text-white rounded-lg shadow hover:bg-color3"
          >
            Add Country
          </button>
        </span>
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
            v-for="(country, index) in loadCountries()"
            :key="country.countryId"
            :countryData="country"
            :no="index + 1 + (currentPage - 1) * itemsPerPage"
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
        :disabled="LastPage"
        class="px-4 py-2"
        :class="LastPage ? 'bg-gray-200 rounded-lg text-gray-800 cursor-not-allowed opacity-50' : 'bg-color4 rounded-lg text-white'"
      >
        Next
      </button>
    </div>
  </div>
</template>

