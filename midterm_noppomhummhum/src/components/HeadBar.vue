<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router';

</script>

<template>
  <nav class="bg-gradient-to-t from-color1 to-color4 p-6">
    <div class="text-white font-bold text-m">
      <div class="flex justify-between items-center h-full">
        <RouterLink 
          class="inline-flex items-center py-2 px-4 rounded-lg transition-colors duration-300"
          :to="{ name: 'medals-view' }"
        >
          <img src="../assets/olympic.png" alt="Medals Icon" class="w-[100px] object-contain" />
          <p class="ml-5 font-newAmsterdam text-3xl font-normal">OYMPIC CHART</p>
        </RouterLink>
        <div>
          
        </div>
        <div>
          <RouterLink :to="{name: 'about-us-page'}">
            <p class="pr-5 font-newAmsterdam text-xl font-normal">About Us</p>
          </RouterLink>
        </div>
      </div>
      <div class="flex justify-center mt-6 space-x-6">

      </div>
    </div>
  </nav>
</template>

