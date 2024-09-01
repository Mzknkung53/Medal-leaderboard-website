<!-- NetworkError.vue -->
<script setup lang="ts">
import { useRouter } from 'vue-router';
const router = useRouter();

function retry() {
  router.go(-1); 
}
</script>

<template>
  <div class="flex flex-col items-center justify-center h-[70vh] text-center">
    <div class="p-2 rounded-lg bg-spiral-pattern">
      <div class="text-white p-8 bg-color1 bg-opacity-60 rounded-lg shadow-lg space-y-6">
        <h1 class="text-4xl font-bold text-red-500">Uh-oh!</h1>
        <h3 class="text-lg mt-4">
          It looks like you are having internet issues! Please take a breath and 
          <a href="#" @click.prevent="retry" class="text-blue-500 underline">click here</a> 
          to try again.
        </h3>
        <p class="mt-2">Sorry, we can't get the data from the server.</p>
        <p class="mt-1">Please try again later.</p>
      </div>
    </div>
  </div>
</template>
