<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import type { Result } from '@/types';
import OlympicService from '@/services/OlympicService';

const route = useRoute();
const country = ref<Result | null>(null);

function loadCountryData(code: string) {
  OlympicService.getCountrieById(parseInt(code, 10))
    .then((response) => {
      country.value = response.data;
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
const medals = computed(() => country.value?.medals ?? { gold: 0, silver: 0, bronze: 0 });

const totalMedals = computed(() => {
  if (medals.value) {
    return medals.value.gold + medals.value.silver + medals.value.bronze;
  }
  return 0;
});

</script>

<template>
  <div class="flex items-center justify-center text-center m-5">
    <div class=" cursor-pointer border-4 border-color4 p-6 bg-color2 rounded-lg">
      <div class="flex items-center gap-3 justify-center">
        <img :src="`https://flagsapi.com/${ country?.alpha2 }/flat/64.png`" alt="Flag of {{ country.country.name }}">
        <h1 class="font-bold text-[25px]">{{ country?.country }}</h1>
      </div>
       
        <div class="flex justify-around items-center space-x-4 mb-4">
            <p>Gold: {{ country?.medals.gold }}</p>
            <p>Silver: {{ country?.medals.silver }}</p>
            <p>Bronze: {{ country?.medals.bronze }}</p>
        </div>
        <p>Total: {{ totalMedals }}</p>
    </div>
    
  </div>
</template>
