<script setup lang="ts">
import { onMounted, ref, computed, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import type { Ref } from 'vue';
import type { Country } from '../types';
import OlympicService from '@/services/OlympicService';
import CountryCard from '@/components/CountryCard.vue';
import NetworkError from '@/components/NetworkError.vue';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const allCountries: Ref<Country[]> = ref([]); // Store all countries
const searchResults: Ref<Country[]> = ref([]); // Store filtered search results
const searchQuery = ref<string>(Array.isArray(route.query.search) ? route.query.search[0] || '' : route.query.search || '');
const currentPage = ref<number>(parseInt(route.query.page as string) || 1); // Page from URL
const itemsPerPage = ref<number>(parseInt(route.query.itemsPerPage as string) || 5); // Items per page from URL

const numberOfCountries = ref(0);
const LastPage = ref(false);
const networkError = ref(false);
const isAdmin = computed(() => authStore.isAdmin); // Check if user is admin

onMounted(() => {
  loadAllCountries(); // Load countries on mount
});

// Fetch all countries from the API
async function loadAllCountries() {
  networkError.value = false;
  try {
    const response = await OlympicService.getAllCountries();
    allCountries.value = response.data;
    filterCountries(); // Filter countries based on initial query
  } catch (error) {
    console.error('Error loading countries:', error);
    networkError.value = true;
  }
}

// Filter and sort countries based on the search query
function filterCountries() {
  const query = searchQuery.value.toLowerCase();

  searchResults.value = allCountries.value
    .filter(
      (country) =>
        country.countryName.toLowerCase().includes(query) ||
        country.countryCode.toLowerCase().includes(query)
    )
    .sort((a, b) => totalGoldMedals(b) - totalGoldMedals(a)); // Sort by gold medals descending

  numberOfCountries.value = searchResults.value.length;
  LastPage.value = (currentPage.value * itemsPerPage.value) >= numberOfCountries.value;
  updateQueryParams(); // Ensure query params are reflected in the URL
}

// Calculate the total gold medals for a country
function totalGoldMedals(country: Country): number {
  if (!Array.isArray(country.sportMedals)) return 0;

  return country.sportMedals.reduce(
    (total, medal) => total + medal.goldMedalCount,
    0
  );
}


// Watch for changes in search query or pagination to update the view
watch([searchQuery, currentPage, itemsPerPage], () => {
  filterCountries(); // Re-filter countries whenever any of these change
});

// Load countries for the current page with pagination
function loadCountriesForPage() {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return searchResults.value.slice(start, end);
}

// Calculate the starting index for the current page
const startIndex = computed(() => (currentPage.value - 1) * itemsPerPage.value);

// Pagination functions
function nextPage() {
  if (!LastPage.value) {
    currentPage.value += 1;
  }
}

function prevPage() {
  if (currentPage.value > 1) {
    currentPage.value -= 1;
  }
}

// Update the query params in the URL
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

// Navigate to the Add Country page
function goToAddCountry() {
  router.push({ path: '/add-country' });
}
</script>

<template>
  <div class="p-6 m-6">
    <div v-if="networkError">
      <NetworkError />
    </div>

    <div v-else class="overflow-x-auto">
      <div class="flex justify-between items-center mb-4">
        <!-- Items per page dropdown -->
        <div class="flex items-center space-x-4">
          <label for="itemsPerPage" class="text-white text-xl">Countries per page:</label>
          <select
            id="itemsPerPage"
            v-model="itemsPerPage"
            @change="filterCountries"
            class="px-4 py-2 rounded"
          >
            <option :value="5">5</option>
            <option :value="10">10</option>
            <option :value="20">20</option>
          </select>
        </div>

        <!-- Add Country Button (only for admins) -->
        <span v-if="isAdmin">
          <button
            @click="goToAddCountry"
            class="px-4 py-2 bg-color4 text-white rounded-lg shadow hover:bg-color3"
          >
            Add Country
          </button>
        </span>
      </div>

      <!-- Search Input -->
      <div class="flex justify-end items-center mb-4">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search country by name"
          class="px-4 py-2 rounded border border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <!-- Country Table -->
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-transparent font-bebasNeue">
          <tr>
            <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider text-center">No.</th>
            <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider text-center">Flag</th>
            <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider">Country</th>
            <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider">
              <div class="flex items-center justify-center">
                <img src="../assets/gold-medal.png" alt="gold medals" class="w-[24px]" />
                Gold
              </div>
            </th>
            <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider">
              <div class="flex items-center justify-center">
                <img src="../assets/silver-medal.png" alt="silver medals" class="w-[24px]" />
                Silver
              </div>
            </th>
            <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider">
              <div class="flex items-center justify-center">
                <img src="../assets/bronze-medal.png" alt="bronze medals" class="w-[24px]" />
                Bronze
              </div>
            </th>
          </tr>
        </thead>
        <tbody class="bg-transparent divide-y divide-gray-200">
          <CountryCard
            v-for="(country, index) in loadCountriesForPage()"
            :key="country.countryId"
            :countryData="country"
            :no="startIndex + index + 1"
          />
        </tbody>
      </table>

      <!-- Pagination Controls -->
      <div class="mt-4 flex justify-between">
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
          :class="LastPage ? 'bg-gray-200 text-gray-800 opacity-50' : 'bg-color4 text-white'">
          Next
        </button>
      </div>
    </div>
  </div>
</template>
