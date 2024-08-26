<script setup lang="ts">
import type { Country } from '@/types';
import { useRouter } from 'vue-router';

const props = defineProps<{
  countryData: Country;
}>();

const router = useRouter()

function goToCountryDetail() {
  router.push({name: 'country-detail', params: { code: props.countryData.country }})
}

</script>

<template>
  <tr class="hover:bg-gray-100 cursor-pointer text-center" @click="goToCountryDetail">
    <td class="px-6 py-4 flex justify-center items-center">
      <img :src="`https://flagsapi.com/${countryData.alpha2 || 'default'}/flat/64.png`" alt="Flag of {{ countryData.country }}" class="w-12 h-8 object-contain">
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-sm font-medium text-gray-900">{{ countryData.country }}</div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-sm text-gray-500">{{ countryData.medals.gold }}</div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-sm text-gray-500">{{ countryData.medals.silver }}</div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-sm text-gray-500">{{ countryData.medals.bronze }}</div>
    </td>
  </tr>
</template>