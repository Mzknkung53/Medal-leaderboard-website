<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { useCountryStore } from '@/stores/countryStore';

const route = useRoute();
const countryStore = useCountryStore();

// Replace this string with your actual data source
const userDataString = '{"roles":["ROLE_USER"],"username":"user"}';

// Parse the JSON string to an object
const userData = JSON.parse(userDataString);

// Extract the username
const username = ref(userData.username); // Use ref for reactivity

const country = computed(() => countryStore.country);

// Compute medals and total medals based on the country data
const totalGoldMedals = computed(() => {
  return country.value?.sportMedals?.reduce((total, sport) => total + sport.goldMedalCount, 0) || 0;
});

const totalSilverMedals = computed(() => {
  return country.value?.sportMedals?.reduce((total, sport) => total + sport.silverMedalCount, 0) || 0;
});

const totalBronzeMedals = computed(() => {
  return country.value?.sportMedals?.reduce((total, sport) => total + sport.bronzeMedalCount, 0) || 0;
});

const totalMedals = computed(() => {
  return totalGoldMedals.value + totalSilverMedals.value + totalBronzeMedals.value;
});

// Cheer up messages from local storage
const cheerUpMessages = ref<string[]>([]);
onMounted(() => {
  const messages = JSON.parse(localStorage.getItem(`cheerup_${route.params.code}`) || '[]');
  cheerUpMessages.value = messages;
});

// Computed property to check for background image
const hasBackgroundImage = computed(() => {
  return !!country.value?.backgroundImage;
});

// Ensure the userAvatar is fetched properly
const userAvatar = localStorage.getItem('userAvatar');

</script>


<template>
  <div v-if="hasBackgroundImage" class="flex h-screen ">
    <!-- Left half with background image -->
    <div class="relative w-1/2 h-full bg-cover bg-center" 
         :style="{ backgroundImage: `url(${country?.backgroundImage})` }">
      <div class="absolute inset-0 bg-gradient-to-r from-transparent to-color1"></div>
    </div>
    
    <!-- Right half with background color -->
    <div class="bg-color1 h-full w-full flex flex-col justify-center items-start p-5 text-white shadow-lg font-oswald">
      <div class="flex flex-col justify-center items-start ml-5 w-full max-w-[34rem] p-5 bg-spiral-pattern text-white rounded-lg shadow-lg font-oswald">
        <div class="flex lg:flex-row justify-center items-start  w-full max-w-xl p-8 bg-color1 bg-opacity-60 rounded-lg shadow-lg space-y-6 lg:space-y-0 lg:space-x-8">
        <!-- Flag and Medals Column -->
          <div class="flex flex-col items-center lg:items-start space-y-1">
            <img 
              :src="`https://flagsapi.com/${country?.countryCode}/flat/64.png`" 
              :alt="`Flag of ${country?.countryName}`" 
              class="w-24 h-24 object-contain" 
            />
            <div class="text-lg font-semibold space-y-4">
              <span class="flex gap-1">
                <img src="../../assets/gold-medal.png" alt="gold medals" class="w-[24px]" />
                <p>{{ totalGoldMedals }}</p>
              </span>
              <span class="flex gap-1">
                <img src="../../assets/silver-medal.png" alt="silver medals" class="w-[24px]" />
                <p>{{ totalSilverMedals }}</p>
              </span>
              <span class="flex gap-1">
                <img src="../../assets/bronze-medal.png" alt="bronze medals" class="w-[24px]" />
                <p>{{ totalBronzeMedals }}</p>
              </span>
              <p class="text-lg sm:text-xl font-bebasNeue font-normal">Total: {{ totalMedals }}</p>
            </div>
          </div>

          <!-- Country Details Column -->
          <div class="flex flex-col items-start justify-center lg:items-start space-y-3 lg:w-1/2 pt-3">
            <p class="text-3xl font-bebasNeue font-normal">{{ country?.countryName }}</p>
            <p class="text-gray-400">{{ country?.countryDescription }}</p>
          </div>
          
        </div>
      </div>
      
      <!-- Cheer Up Messages Section -->
      <div class="mt-6 p-4 w-1/2 max-w-[34rem] text-base ml-5 sm:text-md bg-spiral-pattern bg-opacity-60 rounded-lg">
        <h3 class="text-lg sm:text-xl text-start font-bebasNeue font-normal mb-4">Cheer Up Messages</h3>
        <ul>
          <li 
            v-for="(message, index) in cheerUpMessages" 
            :key="index" 
            class="mt-2 p-5 flex flex-col  bg-color1 bg-opacity-60 border-1 rounded shadow-sm">
            <div class="flex pb-4 space-x-2">
              <img v-if="userAvatar" :src="userAvatar" alt="" class="rounded-full w-8 h-8 object-cover" />
              <div class="text-md">
                {{ username }}
              </div>
            </div>
            <hr>
            <div class="pt-2 pl-2">
              {{ message }}
            </div>
            
          </li>
        </ul>
      </div>
    </div>
  </div>

  <!-- Default layout when no background image is available -->
  <div v-else class="flex flex-col justify-center items-start mx-auto w-full max-w-[34rem] p-5 bg-spiral-pattern text-white rounded-lg shadow-lg font-oswald">
    <div class="flex lg:flex-row justify-center items-start mx-auto w-full max-w-xl p-8 bg-color1 bg-opacity-60 rounded-lg shadow-lg space-y-6 lg:space-y-0 lg:space-x-8">
      <!-- Flag and Medals Column -->
      <div class="flex flex-col items-center lg:items-start space-y-1">
        <img 
          :src="`https://flagsapi.com/${country?.countryCode}/flat/64.png`" 
          :alt="`Flag of ${country?.countryName}`" 
          class="w-24 h-24 object-contain" 
        />
        <div class="text-lg font-semibold space-y-4">
          <span class="flex gap-1">
            <img src="../../assets/gold-medal.png" alt="gold medals" class="w-[24px]" />
            <p>{{ totalGoldMedals }}</p>
          </span>
          <span class="flex gap-1">
            <img src="../../assets/silver-medal.png" alt="silver medals" class="w-[24px]" />
            <p>{{ totalSilverMedals }}</p>
          </span>
          <span class="flex gap-1">
            <img src="../../assets/bronze-medal.png" alt="bronze medals" class="w-[24px]" />
            <p>{{ totalBronzeMedals }}</p>
          </span>
          <p class="text-lg sm:text-xl font-bebasNeue font-normal">Total: {{ totalMedals }}</p>
        </div>
      </div>

      <!-- Country Details Column -->
      <div class="flex flex-col items-start justify-center lg:items-start space-y-3 lg:w-1/2 pt-3">
        <p class="text-3xl font-bebasNeue font-normal">{{ country?.countryName }}</p>
        <p class="text-gray-400">{{ country?.countryDescription }}</p>
      </div>
      
    </div>
    
    <!-- Cheer Up Messages Section -->
    <div class="mt-6 p-4 w-/5 text-base sm:text-md bg-color1 bg-opacity-60 rounded-lg">
      <h3 class="text-lg sm:text-xl text-center font-bebasNeue font-normal mb-4">Cheer Up Messages</h3>
      <ul>
        <li 
          v-for="(message, index) in cheerUpMessages" 
          :key="index" 
          class="mt-2 p-2 bg-color1 bg-opacity-60 rounded shadow-sm">
          {{ message }}
        </li>
      </ul>
    </div>
  </div>
</template>
