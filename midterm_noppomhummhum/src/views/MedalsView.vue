<template>
  <div class="p-6">
    <!-- Search Forms -->
    <div class="flex justify-center mb-6 space-x-6 ">
      <form @submit.prevent="countrysubmit" class="flex items-center space-x-2 bg-white p-2 rounded-lg shadow-md text-medium-gray">
        <input 
          class="rounded-md border border-gray-300 p-2"
          type="text" 
          id="inputData1"
          v-model="searchQuery" 
          placeholder="Country" 
          required
        />
      </form>

      <form @submit.prevent="numberofcountry" class="flex items-center space-x-2 bg-white p-2 rounded-lg shadow-md text-medium-gray">
        <input 
          class="rounded-md border border-gray-300 p-2"
          type="number" 
          id="inputData2" 
          v-model.number="numberOfCountries" 
          placeholder="Number of Countries" 
          required
        />
      </form>
    </div>

    <!-- Country Cards -->
    <div class="country-container flex justify-center flex-wrap">
      <CountryCard
        v-for="country in filteredCountries"
        :key="country.organisation.code"
        :country="country"
        class="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-3"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import type { Ref } from 'vue';
import type { MedalNOC } from '../types'
import OlympicService from '../services/OlympicService'
import CountryCard from '@/components/CountryCard.vue';

const olympic: Ref<MedalNOC[]> = ref([]);
const searchQuery = ref('');  // Variable to hold the search query
const numberOfCountries = ref(olympic.value.length); // Variable to hold the number of countries to display

onMounted(() => {
  OlympicService.getOlympic()
    .then((response) => {
      const aggregatedData = aggregateByCountry(response.data.medalNOC);
      olympic.value = aggregatedData;
      numberOfCountries.value = olympic.value.length; // Initialize number of countries
    })
    .catch((error) => {
      console.error('There was an error!', error);
    });
});

function aggregateByCountry(data: MedalNOC[]): MedalNOC[] {
  const countryMap: Record<string, MedalNOC> = {};

  data.forEach((item) => {
    const countryKey = item.organisation.description;

    if (!countryMap[countryKey]) {
      countryMap[countryKey] = { ...item };
    } else {
      countryMap[countryKey].gold += item.gold;
      countryMap[countryKey].silver += item.silver;
      countryMap[countryKey].bronze += item.bronze;
      countryMap[countryKey].total += item.total;
    }
  });

  return Object.values(countryMap).sort((a, b) => b.gold - a.gold);
}

// Computed property to filter countries based on search query and number of countries
const filteredCountries = computed(() => {
  let filtered = olympic.value;
  
  if (searchQuery.value) {
    filtered = filtered.filter(country =>
      country.organisation.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  }
  
  return filtered.slice(0, numberOfCountries.value);
});

function countrysubmit() {
  // This function will automatically filter based on searchQuery because of v-model
}

function numberofcountry() {
  // This function will automatically limit the number of displayed countries
  // based on the numberOfCountries variable because of v-model.number
}
</script>

<style scoped>
.country-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}

input {
  width: 100%;
  max-width: 300px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-bottom: 20px;
}
</style>
