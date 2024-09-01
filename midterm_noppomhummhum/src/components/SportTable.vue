<script setup lang="ts">
import type { Country } from '@/types';

const props = defineProps<{
  countrySport: Country;
}>();
</script>

<template>
  <tr class=" hover:bg-color4 cursor-pointer text-center font-oswald">
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md font-medium text-white">{{ countrySport.sportsWithMedals.sportName }}</div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md text-white">{{ countrySport.medals.gold }}</div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md text-white">{{ countrySport.medals.silver }}</div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="text-md text-white">{{ countrySport.medals.bronze }}</div>
    </td>
  </tr>
</template>
