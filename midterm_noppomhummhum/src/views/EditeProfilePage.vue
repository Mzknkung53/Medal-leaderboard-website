<script>


</script>
<template>
  <div class="max-w-4xl mx-auto p-8 bg-white shadow-md rounded-md">
    <h1 class="text-2xl font-bold mb-6">Edit Profile</h1>
    <form @submit.prevent="updateCountry">
      <div class="mb-4">
        <label class="block text-gray-700 font-medium mb-2" for="countryName">Username</label>
        <input
          v-model="Username"
          type="text"
          id="countryName"
          class="w-full px-3 py-2 border rounded-md"
          required
        />
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 font-medium mb-2" for="countryCode">Email</label>
        <input
          v-model="countryCode"
          type="text"
          id="countryCode"
          class="w-full px-3 py-2 border rounded-md"
          required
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
          <button
            type="button"
            @click="removeMedal(index)"
            class="px-2 text-red-500"
          >
            Remove
          </button>
        </div>
      </div>

      <button type="submit" class="mt-4 px-6 py-2 bg-green-500 text-white rounded-md">
        SAVE
      </button>
    </form>
  </div>
</template>