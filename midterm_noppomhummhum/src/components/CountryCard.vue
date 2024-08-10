<script setup lang="ts">
import type { MedalNOC } from '@/types'
import { RouterLink } from 'vue-router';

defineProps<{
  country: MedalNOC
}>()

</script>

<template>
  <div class="text-center w-full p-3">
    <div
      class="cursor-pointer border-4 border-light-gray p-6 bg-cookie hover:scale-105 hover:shadow-lg transition-transform duration-300 rounded-lg"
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
