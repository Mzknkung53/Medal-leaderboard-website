<script setup lang="ts">
//@ts-ignore
import HeadBar from '@/components/HeadBar.vue';
import MedalsView from '@/views/MedalsView.vue'
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <div>
    <header>
      <HeadBar></HeadBar>
    </header>
    <main>
      <MedalsView/>
    </main>
    <RouterView/>
  </div>
</template>



