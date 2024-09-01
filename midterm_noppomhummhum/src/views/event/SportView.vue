<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import type { Country } from '@/types';
import OlympicService from '@/services/OlympicService';
import SportTable from '@/components/SportTable.vue';

const route = useRoute();
const countries = ref<Country | null>();

function loadCountryData(code: string) {
  OlympicService.getCountrieById(parseInt(code, 10))
    .then((response) => {
      countries.value = response.data;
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
</script>

<template>
  <div v-if="countries">
    <table class="min-w-full divide-y divide-gray-200">
      <thead class="bg-transparent font-bebasNeue">
        <tr>
          <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider text-center">
            Sport
          </th>
          <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider text-center">
            <div class="flex items-center justify-center">
              <span>
                <img src="@/assets/gold-medal.png" alt="gold medals" class="w-[24px]">
              </span>
              Gold
            </div>
          </th>
          <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider text-center">
            <div class="flex items-center justify-center">
              <span>
                <img src="@/assets/silver-medal.png" alt="silver medals" class="w-[24px]">
              </span>
              Silver
            </div>
          </th>
          <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider text-center">
            <div class="flex items-center justify-center">
              <span>
                <img src="@/assets/bronze-medal.png" alt="bronze medals" class="w-[24px]">
              </span>
              Bronze
            </div>
          </th>
        </tr>
      </thead>
      <tbody class="bg-transparent divide-y divide-gray-200">
        <SportTable
        v-for="country in countries" :key="country.id" :country="countries"
        />
      </tbody>
    </table>
  </div>
</template>

  
  <style>
  /* Tailwind CSS custom styles if needed */
  </style>
  
