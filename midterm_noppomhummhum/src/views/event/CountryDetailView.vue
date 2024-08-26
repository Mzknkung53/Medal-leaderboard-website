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
  const messages = JSON.parse(localStorage.getItem(`cheerup_${route.params.code}`)) || [];
  cheerUpMessages.value = messages;
});
</script>

<template>
  <div class="mx-auto w-1/2 p-6 rounded-lg bg-white">
    <!-- Country Details Box -->
    <div class="columns-2 gap-2">
      <div>
        <img :src="`https://flagsapi.com/${ country?.alpha2 }/flat/64.png`" alt="Flag of {{ country.country.name }}"/>
        <p>Gold: {{ country?.medals.gold }}</p>
        <p>Silver: {{ country?.medals.silver }}</p>
        <p>Bronze: {{ country?.medals.bronze }}</p>
        <p>Total: {{ totalMedals }}</p>
      </div>
      <div>
        <p>{{ country?.country }}</p>
        <p>{{ country?.countryDetail }}</p>
        <p>{{ country?.area }}</p>
        <p>{{ country?.population }}</p>
      </div>
    </div>

    <!-- Cheer Up Messages Section -->
    <div class="mt-8 p-4 bg-gray-100 rounded-lg">
      <h3 class="text-lg font-bold mb-4">Cheer Up Messages</h3>
      <ul>
        <li v-for="(message, index) in cheerUpMessages" :key="index" class="mt-2 p-2 bg-white rounded shadow-sm">
          {{ message }}
        </li>
      </ul>
    </div>
  </div>
</template>
