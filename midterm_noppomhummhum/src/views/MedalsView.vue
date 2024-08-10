<script setup lang="ts">
import { onMounted, ref, toRaw } from 'vue'
import type { Ref } from 'vue';
import type { MedalNOC } from '../types'
import OlympicService from '../services/OlympicService'

// Initialize 'olympic' with the correct type
const olympic: Ref<MedalNOC[]> = ref([])

onMounted(() => {
  OlympicService.getOlympic()
    .then((response) => {
      // Check the structure of the response
      console.log('Full API Response:', response.data)
      
      // Access the 'medalNOC' array from the response
      olympic.value = response.data.medalNOC
      
      // Log the unwrapped data for inspection
      console.log('Olympic Data:', toRaw(olympic.value))
    })
    .catch((error) => {
      console.error('There was an error!', error)
    })
})
</script>

<template>
  <div>
    <div v-for="event in olympic" :key="event.sport + '-' + event.gender">
      <h1>{{ event.organisation.description }} - {{ event.sport }}</h1>
      <p>Gold: {{ event.gold }}</p>
      <p>Silver: {{ event.silver }}</p>
      <p>Bronze: {{ event.bronze }}</p>
      <p>Total: {{ event.total }}</p>
      <p>Rank: {{ event.rank }}</p>
      <p>Rank Total: {{ event.rankTotal }}</p>
    </div>
  </div>
</template>
