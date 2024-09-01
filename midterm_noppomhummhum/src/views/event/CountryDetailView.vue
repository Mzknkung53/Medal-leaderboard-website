<!-- CountryDetailView.vue -->
<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import type { Country } from '@/types';
import OlympicService from '@/services/OlympicService';

const route = useRoute();
const country = ref<Country | null>(null);

function loadCountryData(code: string) {
  OlympicService.getCountrieById(parseInt(code, 10))
    .then((response) => {
      country.value = response.data;
    })
    .catch((error) => {
      console.error('There was an error!', error);
    });
}

onMounted(() => {
  loadCountryData(route.params.code as string);
});

// Watch for route changes and reload the data
watch(
  () => route.params.code,
  (newCode) => {
    loadCountryData(newCode as string);
  }
);

const medals = computed(() => country.value?.medals ?? { gold: 0, silver: 0, bronze: 0 });
const totalMedals = computed(() => {
  if (medals.value) {
    return medals.value.gold + medals.value.silver + medals.value.bronze;
  }
  return 0;
});

const cheerUpMessages = ref<string[]>([]);

onMounted(() => {
  const messages = JSON.parse(localStorage.getItem(`cheerup_${route.params.code}`) || "[]");
  cheerUpMessages.value = messages;
});
</script>

<template>
  <div class="flex flex-col justify-center items-start mx-auto w-full max-w-[34rem] p-2 bg-spiral-pattern text-white  rounded-lg shadow-lg font-oswald">
      <div class="flex lg:flex-row justify-center items-start mx-auto w-full max-w-xl p-8 bg-color1 bg-opacity-60  rounded-lg shadow-lg space-y-6 lg:space-y-0 lg:space-x-8">
      <!-- Flag and Medals Column -->
      <div class="flex flex-col items-center lg:items-start space-y-1 ">
        <img :src="`https://flagsapi.com/${ country?.alpha2 }/flat/64.png`" alt="Flag of {{ country.country.name }}" class="w-24 h-24 object-contain" />
        <div class="text-lg font-semibold space-y-4">
          <span class="flex gap-1">
            <img src="../../assets/gold-medal.png" alt="gold medals" class="w-[24px]">
            <p>{{ country?.medals.gold }}</p>
          </span>
          <span class="flex gap-1">
            <img src="../../assets/silver-medal.png" alt="silver medals" class="w-[24px]">
            <p> {{ country?.medals.silver }}</p>
          </span>
          <span class="flex gap-1">
            <img src="../../assets/bronze-medal.png" alt="bronze medals" class="w-[24px]">
            <p>{{ country?.medals.bronze }}</p>
          </span>
          <p class="text-xl font-bebasNeue font-normal">Total: {{ totalMedals }}</p>
        </div>
      </div>
      
      <!-- Country Details Column -->
      <div class="flex flex-col items-start justify-center lg:items-start space-y-3 lg:w-1/2 pt-3">
        <p class="text-3xl font-bebasNeue font-normal">{{ country?.country }}</p>
        <p class="text-gray-400">{{ country?.countryDetail }}</p>
        <p class="text-lg">Area: {{ country?.area }} km²</p>
        <p class="text-lg">Population: {{ country?.population }}</p>
      </div>
    </div>
    <!-- Cheer Up Messages Section -->
    <div class="my-5 p-4 w-full text-md bg-color1 bg-opacity-60 rounded-lg">
      <h3 class="text-xl text-center font-bebasNeue font-normal mb-4">Cheer Up Messages</h3>
      <ul>
        <li v-for="(message, index) in cheerUpMessages" :key="index" class="mt-2 p-2 bg-color1 bg-opacity-60 rounded shadow-sm">
          {{ message }}
        </li>
      </ul>
    </div>
  </div>
</template>
