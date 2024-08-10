<template>
  <div class="country-container flex justify-center items-center flex-col">
    <CountryCard
      v-for="country in olympic"
      :key="country.organisation.code"
      :country="country"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue';
import type { MedalNOC } from '../types'
import OlympicService from '../services/OlympicService'
import CountryCard from '@/components/CountryCard.vue';

const olympic: Ref<MedalNOC[]> = ref([])

onMounted(() => {
  OlympicService.getOlympic()
    .then((response) => {
      const aggregatedData = aggregateByCountry(response.data.medalNOC)
      olympic.value = aggregatedData
    })
    .catch((error) => {
      console.error('There was an error!', error)
    })
})

function aggregateByCountry(data: MedalNOC[]): MedalNOC[] {
  const countryMap: Record<string, MedalNOC> = {};

  data.forEach((item) => {
    const countryKey = item.organisation.description;

    if (!countryMap[countryKey]) {
      countryMap[countryKey] = { ...item };
    } else {
      countryMap[countryKey].gold += item.gold;
      countryMap[countryKey].silver += item.silver;
      countryMap[countryKey].bronze += item.bronze;
      countryMap[countryKey].total += item.total;
    }
  });

  return Object.values(countryMap).sort((a, b) => b.gold - a.gold);
}
</script>

<style scoped>
.event-container {
  display: flex;
  justify-content: center; 
  align-items: center;     
  flex-direction: column;  
  min-height: 100vh;       
}
</style>
