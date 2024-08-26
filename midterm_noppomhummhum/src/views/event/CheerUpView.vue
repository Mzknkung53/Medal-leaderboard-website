<!-- CheerUpView.vue -->
<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
const cheerUpMessage = ref('');
const countryCode = ref(route.params.code);

function submitCheerUp() {
  // Save the cheer-up message to the localStorage or an API call here
  const savedMessages = JSON.parse(localStorage.getItem(`cheerup_${countryCode.value}`)) || [];
  savedMessages.push(cheerUpMessage.value);
  localStorage.setItem(`cheerup_${countryCode.value}`, JSON.stringify(savedMessages));

  // Redirect back to the country detail page after submission
  router.push({ name: 'country-detail', params: { code: countryCode.value } });
}
</script>

<template>
  <div class="p-6 m-6">
    <h2 class="text-2xl mb-4">Cheer Up for {{ countryCode }}</h2>
    <textarea v-model="cheerUpMessage" class="w-full p-2 border rounded mb-4" rows="4" placeholder="Type your cheer-up message..."></textarea>
    <button @click="submitCheerUp" class="px-4 py-2 bg-blue-500 text-white rounded">Submit</button>
  </div>
</template>
