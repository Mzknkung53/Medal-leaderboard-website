<script setup lang="ts">
//@ts-ignore
import HeadBar from '@/components/HeadBar.vue';
import { ref, watch } from 'vue';
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router';

const router = useRouter()
const route = useRoute()
const pageSize = ref(Number(route.query.pageSize) || 2)
watch(
  () => route.query.pageSize,
  (newPageSize) => {
    pageSize.value = Number(newPageSize) || 2
  }
)
</script>

<template>
  <div class="bg-color1 h-screen">
    <header>
      <HeadBar/>
    </header>
    <router-view></router-view>
  </div>
</template>



