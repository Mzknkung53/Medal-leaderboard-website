<script setup lang="ts">
import type { Country } from '@/types';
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
  });
}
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
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md font-medium text-white">{{ countryData.countryName }}</div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md text-white">{{ getMedalCount('GOLD') }}</div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md text-white">{{ getMedalCount('SILVER') }}</div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md text-white">{{ getMedalCount('BRONZE') }}</div>
    </td>
  </tr>
</template>
