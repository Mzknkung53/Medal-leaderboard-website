<script setup lang="ts">
import { computed } from 'vue';
import type { Country } from '@/types';

// Define the prop to accept country data
const props = defineProps<{ country: Country }>();

// Computed property to access sportsWithMedals from the country data
const sportsWithMedals = computed(() => props.country.sportsWithMedals);

</script>

<template>
  <div v-if="country" class="overflow-x-auto p-6 m-6">
    <!-- Your table and pagination code here -->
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
      <div>

      </div>
      <tbody class="bg-transparent divide-y divide-gray-200">
        <tr v-for="(sport, index) in sportsWithMedals" :key="index" class="hover:bg-color4 cursor-pointer text-center font-oswald">
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-md font-medium text-white">{{ sport.sport }}</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-md text-white">{{ sport.medals.gold }}</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-md text-white">{{ sport.medals.silver }}</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-md text-white">{{ sport.medals.bronze }}</div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <div v-else>
    <p>Loading...</p>
  </div>
</template>
