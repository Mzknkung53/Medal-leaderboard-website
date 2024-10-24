<script setup lang="ts">
import { computed } from 'vue';
import type { Country } from '@/types';

// Define the prop to accept country data
const props = defineProps<{ country: Country }>();

// Check if the country prop is received correctly
console.log('Country props received:', props.country);

// Computed property to access sportsMedals from the country data
const sportsMedals = computed(() => {
  // Log sports medals data
  console.log('Sports medals data:', props.country?.sportMedals);
  return props.country?.sportMedals || [];
});

</script>

<template>
  <div v-if="sportsMedals.length > 0" class="overflow-x-auto p-6 m-6 ">
    <h2 class="text-2xl font-bold text-white mb-4">{{ props.country.countryName }} Medals</h2>
    <table class="min-w-full divide-y divide-gray-200">
      <thead class="bg-transparent font-bebasNeue">
        <tr>
          <th class="px-6 py-3 text-xl font-medium text-white uppercase tracking-wider">Sport</th>
          <th class="px-6 py-3 text-left text-xl font-medium text-white uppercase tracking-wider">
            <div class="flex items-center justify-center">
              <span><img src="../../assets/gold-medal.png" alt="gold medals" class="w-[24px]"></span>
              Gold
            </div>
          </th>
          <th class="px-6 py-3 text-left text-xl font-medium text-white uppercase tracking-wider">
            <div class="flex items-center justify-center">
              <span><img src="../../assets/silver-medal.png" alt="silver medals" class="w-[24px]"></span>
              Silver
            </div>
          </th>
          <th class="px-6 py-3 text-left text-xl font-medium text-white uppercase tracking-wider">
            <div class="flex items-center justify-center">
              <span><img src="../../assets/bronze-medal.png" alt="bronze medals" class="w-[24px]"></span>
              Bronze
            </div>
          </th>
        </tr>
      </thead>
      <tbody class="bg-transparent divide-y divide-gray-200">
        <tr 
          v-for="(sport, index) in sportsMedals" 
          :key="index" 
          class="hover:bg-color4 cursor-pointer text-center font-oswald"
        >
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-md font-medium text-white">{{ sport.sportName }}</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-md text-white">{{ sport.goldMedalCount }}</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-md text-white">{{ sport.silverMedalCount }}</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-md text-white">{{ sport.bronzeMedalCount }}</div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <div v-else>
    <p class="text-white">No medal data available for {{ props.country.countryName }}.</p>
  </div>
</template>
