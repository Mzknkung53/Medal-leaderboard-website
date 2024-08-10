<script setup lang="ts">
import type { MedalNOC } from '@/types'

defineProps<{
  country: MedalNOC
}>()

</script>

<template>
  <div class="event-card text-center w-[300px] m-[5px]">
    <div
      class="cursor-pointer border border-gray-600 p-8 w-[350px] mb-4 hover:scale-105 hover:shadow-lg"
    >
      <h2 class="text-xl font-bold mb-4">{{ country.organisation.description }}</h2>
      <p class="mt-2">
        Gold: {{ country.gold }}, 
        Silver: {{ country.silver }}, 
        Bronze: {{ country.bronze }}
        <span class="block mt-2">Total: {{ country.total }}</span>
      </p>
    </div>
  </div>
</template>
