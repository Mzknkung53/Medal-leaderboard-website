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
  <div class="flex justify-center items-center min-h-screen flex-col text-white">
    <h1>Oops!</h1>
    <h3>The {{ resource }} you're looking for is not here.</h3>
    <router-link to="/">Back to the home page</router-link>
  </div>
</template>
