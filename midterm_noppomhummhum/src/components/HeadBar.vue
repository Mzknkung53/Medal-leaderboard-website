<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router';

</script>

<template>
  <nav class="bg-color4 p-6">
    <div class="text-white font-bold text-m">
      <div class="flex justify-center items-center h-full">
        <RouterLink 
          class="inline-flex items-center py-2 px-4 rounded-lg shadow-md transition-colors duration-300 bg-white"
          :to="{ name: 'medals-view' }"
        >
          <img src="../assets/olympic.png" alt="Medals Icon" class="w-[300px] object-contain" />
        </RouterLink>
      </div>
      <div class="flex justify-center mt-6 space-x-6">

      </div>
    </div>
  </nav>
</template>

