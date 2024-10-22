<!-- CountryDetailView.vue -->
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { useCountryStore } from '@/stores/countryStore';

const route = useRoute();
const countryStore = useCountryStore();

// Computed property to access the country data from the store
const country = computed(() => countryStore.country);

// Compute medals and total medals based on the country data
// Calculate total medals
const totalGoldMedals = computed(() => {
  return country.value?.sportMedals?.reduce((total, sport) => total + sport.goldMedalCount, 0) || 0;
});

const totalSilverMedals = computed(() => {
  return country.value?.sportMedals?.reduce((total, sport) => total + sport.silverMedalCount, 0) || 0;
});

const totalBronzeMedals = computed(() => {
  return country.value?.sportMedals?.reduce((total, sport) => total + sport.bronzeMedalCount, 0) || 0;
});

const totalMedals = computed(() => {
  return totalGoldMedals.value + totalSilverMedals.value + totalBronzeMedals.value;
});

// Load cheer up messages from localStorage
const cheerUpMessages = ref<string[]>([]);
onMounted(() => {
  const messages = JSON.parse(localStorage.getItem(`cheerup_${route.params.code}`) || '[]');
  cheerUpMessages.value = messages;
});
</script>

<template>
  <div class="flex flex-col justify-center items-start mx-auto w-full max-w-[34rem] p-2 bg-spiral-pattern text-white rounded-lg shadow-lg font-oswald">
    <div class="flex lg:flex-row justify-center items-start mx-auto w-full max-w-xl p-8 bg-color1 bg-opacity-60 rounded-lg shadow-lg space-y-6 lg:space-y-0 lg:space-x-8">
      
      <!-- Flag and Medals Column -->
      <div class="flex flex-col items-center lg:items-start space-y-1">
        <img 
          :src="`https://flagsapi.com/${country?.countryCode}/flat/64.png`" 
          :alt="`Flag of ${country?.countryName}`" 
          class="w-24 h-24 object-contain" 
        />
        <div class="text-lg font-semibold space-y-4">
          <span class="flex gap-1">
            <img src="../../assets/gold-medal.png" alt="gold medals" class="w-[24px]" />
            <p>{{ totalGoldMedals }}</p>
          </span>
          <span class="flex gap-1">
            <img src="../../assets/silver-medal.png" alt="silver medals" class="w-[24px]" />
            <p>{{ totalSilverMedals }}</p>
          </span>
          <span class="flex gap-1">
            <img src="../../assets/bronze-medal.png" alt="bronze medals" class="w-[24px]" />
            <p>{{ totalBronzeMedals }}</p>
          </span>
          <p class="text-xl font-bebasNeue font-normal">Total: {{ totalMedals }}</p>
        </div>
      </div>
      
      <!-- Country Details Column -->
      <div class="flex flex-col items-start justify-center lg:items-start space-y-3 lg:w-1/2 pt-3">
        <p class="text-3xl font-bebasNeue font-normal">{{ country?.countryName }}</p>
        <p class="text-gray-400">{{ country?.countryDescription }}</p>
      </div>
      
    </div>
    
    <!-- Cheer Up Messages Section -->
    <div class="my-5 p-4 w-full text-md bg-color1 bg-opacity-60 rounded-lg">
      <h3 class="text-xl text-center font-bebasNeue font-normal mb-4">Cheer Up Messages</h3>
      <ul>
        <li 
          v-for="(message, index) in cheerUpMessages" 
          :key="index" 
          class="mt-2 p-2 bg-color1 bg-opacity-60 rounded shadow-sm"
        >
          {{ message }}
        </li>
      </ul>
    </div>
  </div>
</template>
