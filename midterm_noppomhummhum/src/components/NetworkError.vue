<!-- NetworkError.vue -->
<script setup lang="ts">
import { useRouter } from 'vue-router';
const router = useRouter();

function retry() {
  router.go(-1); 
}
</script>

<template>
  <div class="flex flex-col items-center justify-center h-screen bg-gray-100 text-center">
    <h1 class="text-4xl font-bold text-red-500">Uh-oh!</h1>
    <h3 class="text-lg text-gray-700 mt-4">
      It looks like you are having internet issues! Please take a breath and 
      <a href="#" @click.prevent="retry" class="text-blue-500 underline">click here</a> 
      to try again.
    </h3>
    <p class="mt-2 text-gray-600">Sorry, we can't get the data from the server.</p>
    <p class="mt-1 text-gray-600">Please try again later.</p>
  </div>
</template>
