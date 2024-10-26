<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';
import type { AxiosError } from 'axios';

const router = useRouter();

const countryName = ref('');
const countryCode = ref('');
const countryDescription = ref('');
const backgroundImage = ref('');
const sportMedals = ref([
  { sportName: '', goldMedalCount: 0, silverMedalCount: 0, bronzeMedalCount: 0 },
]);

async function submitCountry() {
  try {
    const countryData = {
      countryName: countryName.value,
      countryCode: countryCode.value,
      countryDescription: countryDescription.value,
      backgroundImage: backgroundImage.value,
      sportMedals: sportMedals.value,
    };

    console.log('Sending data:', countryData); // Debugging log

    await axios.post('http://localhost:8080/countries', countryData);
    alert('Country added successfully!');
    router.push('/');
  } catch (error) {
    const axiosError = error as AxiosError;
    console.error(
      'Failed to add country:',
      axiosError.response ? axiosError.response.data : axiosError.message
    );
    alert('An error occurred while adding the country.');
  }
}

// Function to add a new sport medal
function addMedal() {
  sportMedals.value.push({
    sportName: '',
    goldMedalCount: 0,
    silverMedalCount: 0,
    bronzeMedalCount: 0,
  });
}

// Function to remove a sport medal by index
function removeMedal(index: number) {
  sportMedals.value.splice(index, 1);
}
</script>

<template>
  <div class="max-w-4xl mx-auto p-8 bg-white shadow-md rounded-md">
    <h1 class="text-2xl font-bold mb-6">Add Country</h1>
    <form @submit.prevent="submitCountry">
      <div class="mb-4">
        <label class="block text-gray-700 font-medium mb-2" for="countryName">Country Name</label>
        <input
          v-model="countryName"
          type="text"
          id="countryName"
          class="w-full px-3 py-2 border rounded-md"
          required
        />
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 font-medium mb-2" for="countryCode">Country Code</label>
        <input
          v-model="countryCode"
          type="text"
          id="countryCode"
          class="w-full px-3 py-2 border rounded-md"
          required
        />
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 font-medium mb-2" for="countryDescription">Description</label>
        <textarea
          v-model="countryDescription"
          id="countryDescription"
          class="w-full px-3 py-2 border rounded-md"
          required
        ></textarea>
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 font-medium mb-2" for="backgroundImage">Background Image URL</label>
        <input
          v-model="backgroundImage"
          type="text"
          id="backgroundImage"
          class="w-full px-3 py-2 border rounded-md"
        />
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 font-medium mb-2">Sport Medals</label>
        <div v-for="(medal, index) in sportMedals" :key="index" class="mb-2 flex space-x-2">
          <input
            v-model="medal.sportName"
            placeholder="Sport Name"
            class="flex-1 px-2 py-1 border rounded-md"
            required
          />
          <input
            v-model.number="medal.goldMedalCount"
            type="number"
            placeholder="Gold"
            class="w-20 px-2 py-1 border rounded-md"
          />
          <input
            v-model.number="medal.silverMedalCount"
            type="number"
            placeholder="Silver"
            class="w-20 px-2 py-1 border rounded-md"
          />
          <input
            v-model.number="medal.bronzeMedalCount"
            type="number"
            placeholder="Bronze"
            class="w-20 px-2 py-1 border rounded-md"
          />
          <button type="button" @click="removeMedal(index)" class="px-2 text-red-500">
            Remove
          </button>
        </div>
        <button type="button" @click="addMedal" class="mt-2 px-4 py-2 bg-blue-500 text-white rounded-md">
          Add Sport Medal
        </button>
      </div>

      <button type="submit" class="mt-4 px-6 py-2 bg-green-500 text-white rounded-md">
        Submit
      </button>
    </form>
  </div>
</template>


