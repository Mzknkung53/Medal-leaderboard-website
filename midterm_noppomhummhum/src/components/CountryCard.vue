<script setup lang="ts">
import type { Country } from '@/types';
import { useRouter, useRoute } from 'vue-router';

const props = defineProps<{
  countryData: Country;
  no: number;
}>();

const router = useRouter();
const route = useRoute();

function goToCountryDetail() {
  router.push({
    name: 'country-detail',
    params: { code: props.countryData.id },
    query: { page: route.query.page || 1 } 
  });
}
</script>


<template>
  <tr class=" hover:bg-color4 cursor-pointer text-center font-oswald" @click="goToCountryDetail">
    <td class="px-6 py-4 text-white">
      {{ no }}
    </td>
    <td class="px-6 py-4 flex justify-center items-center">
      <img :src="`https://flagsapi.com/${countryData.alpha2 || 'default'}/flat/64.png`" alt="Flag of {{ countryData.country }}" class="w-12 h-8 object-contain">
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md font-medium text-white">{{ countryData.country }}</div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md text-white">{{ countryData.medals.gold }}</div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md text-white">{{ countryData.medals.silver }}</div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md text-white">{{ countryData.medals.bronze }}</div>
    </td>
  </tr>
</template>