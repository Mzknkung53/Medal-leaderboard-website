<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router';

</script>

<template>
  <nav class="bg-gray-800 p-4">
    <div class="text-white font-bold text-xl flex flex-col items-center">
      <RouterLink :to="{ name: 'medals-view' }">OLYMPIC MEDALS</RouterLink>
    </div>
  </nav>
</template>