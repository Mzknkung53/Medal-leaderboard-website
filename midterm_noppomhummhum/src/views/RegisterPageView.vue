<script setup lang="ts">

</script>

<template>
    <div class="flex items-center justify-center min-h-screen bg-gray-100">
      <div class="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 class="text-2xl font-bold mb-6 text-center">Register</h2>
        <form @submit.prevent="register">
          <div class="mb-4">
            <label class="block text-gray-700">Username</label>
            <input
              v-model="username"
              type="text"
              class="w-full p-2 border rounded mt-1"
              placeholder="Enter your username"
            />
          </div>
          <div class="mb-4">
            <label class="block text-gray-700">Avatar</label>
            <input
              type="file"
              @change="onFileChange"
              class="w-full p-2 border rounded mt-1"
            />
          </div>
          <div class="mb-4">
            <label class="block text-gray-700">Password</label>
            <input
              v-model="password"
              type="password"
              class="w-full p-2 border rounded mt-1"
              placeholder="Enter your password"
            />
          </div>
          <div class="mb-6">
            <label class="block text-gray-700">Confirm Password</label>
            <input
              v-model="confirmPassword"
              type="password"
              class="w-full p-2 border rounded mt-1"
              placeholder="Confirm your password"
            />
          </div>
          <button
            type="submit"
            class="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  </template>
  