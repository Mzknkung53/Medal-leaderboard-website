<script setup lang="ts">
import { defineProps, withDefaults } from 'vue';

const props = withDefaults(
  defineProps<{
    resource: string
  }>(),
  {
    resource: 'page',
  }
);
</script>

<template>
  <div class="flex justify-center items-center h-[70vh] p-10">
    <div class="p-2 rounded-lg  bg-spiral-pattern ">
      <div class="text-white text-center p-8 bg-color1 bg-opacity-60 rounded-lg shadow-lg space-y-6">
        <p class="text-4xl font-bebasNeue">Oops!</p>
        <p class="text-2xl my-5 font-bebasNeue">The {{ resource }} you're looking for is not here.</p>
        <router-link to="/" class="text-lg text-blue-500  underline">Back to the home page</router-link>
      </div>
    </div>
  </div>
  
</template>
