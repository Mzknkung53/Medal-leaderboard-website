<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { useCountryStore } from '@/stores/countryStore';

const route = useRoute();
const countryStore = useCountryStore();

// Computed property to access the country data from the store
const country = computed(() => countryStore.country);

// Compute medals and total medals based on the country data
const medals = computed(() => country.value?.medals ?? { gold: 0, silver: 0, bronze: 0 });
const totalMedals = computed(() => {
  return medals.value.gold + medals.value.silver + medals.value.bronze;
});

// Load cheer up messages from localStorage
const cheerUpMessages = ref<string[]>([]);
onMounted(() => {
  const messages = JSON.parse(localStorage.getItem(`cheerup_${route.params.code}`) || "[]");
  cheerUpMessages.value = messages;
});
</script>

<template>
  <div class="flex flex-col justify-center items-start mx-auto w-full max-w-[34rem] p-4 sm:p-6 bg-spiral-pattern text-white rounded-lg shadow-lg font-oswald">
    <div class="flex flex-col lg:flex-row justify-center items-center lg:items-start mx-auto w-full bg-color1 bg-opacity-60 rounded-lg shadow-lg space-y-6 lg:space-y-0 lg:space-x-8 p-4 sm:p-8">
      <!-- Flag and Medals Column -->
      <div class="flex flex-col items-center lg:items-start space-y-1">
        <img :src="`https://flagsapi.com/${country?.alpha2}/flat/64.png`" alt="Flag of {{ country?.country }}" class="w-16 h-16 sm:w-24 sm:h-24 object-contain" />
        <div class="text-base sm:text-lg font-semibold space-y-4">
          <span class="flex gap-1">
            <img src="../../assets/gold-medal.png" alt="gold medals" class="w-5 h-5 sm:w-[24px] sm:h-[24px]" />
            <p>{{ medals.gold }}</p>
          </span>
          <span class="flex gap-1">
            <img src="../../assets/silver-medal.png" alt="silver medals" class="w-5 h-5 sm:w-[24px] sm:h-[24px]" />
            <p>{{ medals.silver }}</p>
          </span>
          <span class="flex gap-1">
            <img src="../../assets/bronze-medal.png" alt="bronze medals" class="w-5 h-5 sm:w-[24px] sm:h-[24px]" />
            <p>{{ medals.bronze }}</p>
          </span>
          <p class="text-lg sm:text-xl font-bebasNeue font-normal">Total: {{ totalMedals }}</p>
        </div>
      </div>
      
      <!-- Country Details Column -->
      <div class="flex flex-col items-center lg:items-start justify-center space-y-3 lg:w-1/2 pt-3">
        <p class="text-2xl sm:text-3xl font-bebasNeue font-normal text-center lg:text-left">{{ country?.country }}</p>
        <p class="text-gray-400 text-center lg:text-left">{{ country?.countryDetail }}</p>
        <p class="text-base sm:text-lg">Area: {{ country?.area }} km²</p>
        <p class="text-base sm:text-lg">Population: {{ country?.population }}</p>
      </div>
    </div>

    <!-- Cheer Up Messages Section -->
    <div class="mt-6 p-4 w-full text-base sm:text-md bg-color1 bg-opacity-60 rounded-lg">
      <h3 class="text-lg sm:text-xl text-center font-bebasNeue font-normal mb-4">Cheer Up Messages</h3>
      <ul>
        <li v-for="(message, index) in cheerUpMessages" :key="index" class="mt-2 p-2 bg-color1 bg-opacity-60 rounded shadow-sm">
          {{ message }}
        </li>
      </ul>
    </div>
  </div>
</template>
