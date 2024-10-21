<!-- CheerUpView.vue -->
<script setup lang="ts">
import { useCountryStore } from '@/stores/countryStore';
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
const cheerUpMessage = ref('');
const countryCode = ref(route.params.code);
const country = useCountryStore();

function submitCheerUp() {
  // Save the cheer-up message to the localStorage or an API call here
  const savedMessages = JSON.parse(localStorage.getItem(`cheerup_${countryCode.value}`) || '[]') ;
  savedMessages.push(cheerUpMessage.value);
  localStorage.setItem(`cheerup_${countryCode.value}`, JSON.stringify(savedMessages));

  // Redirect back to the country detail page after submission
  router.push({ name: 'country-detail', params: { code: countryCode.value } });
}
</script>

<template>
  <div class="p-6 m-6 w-1/2 flex flex-col items-center mx-auto">
    <h2 class="text-3xl mb-4 font-bebasNeue font-normal text-white">Cheer Up for {{ country.country?.countryName }}</h2>
    <textarea v-model="cheerUpMessage" class="w-full p-2 border rounded mb-4" rows="4" placeholder="Type your cheer-up message..."></textarea>
    <button @click="submitCheerUp" class="px-4 py-2 bg-color4 text-white font-oswald font-normal text-xl rounded">Submit</button>
  </div>
</template>
