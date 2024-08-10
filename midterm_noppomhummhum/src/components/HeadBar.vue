<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router';

</script>

<template>
  <nav class="bg-medium-gray p-6">

    <div class="text-white font-bold text-m">

      <div class="flex justify-center items-center h-full ">
        <RouterLink 
          class="inline-flex items-center py-2 px-4 rounded-lg shadow-md hover:bg-dark-purple transition-colors duration-300"
          :to="{ name: 'medals-view' }"
          >
          <img src="../assets/olympic.png" alt="Medals Icon" class="w-[300px] object-contain" />
        </RouterLink>

      </div>

      <div class="flex justify-center mt-6 space-x-6">
        <form @submit.prevent="handleSubmit" class="flex items-center space-x-2 bg-white p-2 rounded-lg shadow-md text-medium-gray">
          <input 
            class="rounded-md border border-gray-300 p-2"
            type="text" 
            id="inputData1"
            v-model="inputValue" 
            placeholder="Country" 
            required
          />
          <button class="bg-dark-blue text-white px-4 py-2 rounded-md hover:bg-dark-purple transition-colors duration-300" type="submit">
            Apply
          </button>
        </form>

        <form @submit.prevent="handleSubmit" class="flex items-center space-x-2 bg-white p-2 rounded-lg shadow-md text-medium-gray">
          <input 
            class="rounded-md border border-gray-300 p-2"
            type="text" 
            id="inputData2" 
            v-model="inputValue" 
            placeholder="Number of Country" 
            required
          />
          <button class="bg-dark-blue text-white px-4 py-2 rounded-md hover:bg-dark-purple transition-colors duration-300" type="submit">
            Apply
          </button>
        </form>

      </div>

    </div>
  </nav>
</template>
