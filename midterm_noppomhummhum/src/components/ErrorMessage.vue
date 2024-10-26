<script setup lang="ts">
import { defineComponent, h } from 'vue';

interface ErrorMessageProps {
  id: string;
}

defineProps<ErrorMessageProps>();
</script>

<template>
  <p :id="id" aria-live="assertive" class="errorMessage">
    <slot />
  </p>
</template>
