<script setup lang="ts">
import type { Country } from '@/types';
import { computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const props = defineProps<{
  countryData: Country;
  no: number;
}>();

const router = useRouter();
const route = useRoute();

function getMedalCount(medalType: 'GOLD' | 'SILVER' | 'BRONZE'): number {
  return props.countryData.sportMedals
    .filter((medal) => medal.medalType === medalType)
    .reduce((total, medal) => total + medal.medalCount, 0);
}

function goToCountryDetail() {
  router.push({
    name: 'country-detail',
    params: { code: props.countryData.countryId },
    query: { page: route.query.page || 1 },
    query: { page: route.query.page || 1 } 
  });
}

// Calculate total medals
const totalGoldMedals = computed(() => {
  return props.countryData.sportMedals?.reduce((total, sport) => total + sport.goldMedalCount, 0);
});

const totalSilverMedals = computed(() => {
  return props.countryData.sportMedals?.reduce((total, sport) => total + sport.silverMedalCount, 0);
});

const totalBronzeMedals = computed(() => {
  return props.countryData.sportMedals?.reduce((total, sport) => total + sport.bronzeMedalCount, 0);
});
</script>

<template>
  <tr class="hover:bg-color4 cursor-pointer text-center font-oswald" @click="goToCountryDetail">
    <td class="px-6 py-4 text-white">
      {{ no }}
    </td>
    <td class="px-6 py-4 flex justify-center items-center">
      <img :src="`https://flagsapi.com/${countryData.countryCode || 'default'}/flat/64.png`" 
           alt="Flag of {{ countryData.countryName }}" 
           class="w-12 h-8 object-contain" />
      <img :src="`https://flagsapi.com/${countryData.countryCode || 'default'}/flat/64.png`" alt="Flag of {{ countryData.country }}" class="w-12 h-8 object-contain">
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md font-medium text-white">{{ countryData.countryName }}</div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md text-white">{{ totalGoldMedals }}</div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md text-white">{{ totalSilverMedals }}</div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md text-white">{{ totalBronzeMedals }}</div>
    </td>
  </tr>
</template>
