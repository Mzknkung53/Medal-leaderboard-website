<script setup lang="ts">
import InputText from '@/components/InputText.vue';
import * as yup from 'yup'
import { useField, useForm } from 'vee-validate';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

const router = useRouter()

const validationSchema = yup.object({
    username: yup.string().required('The username is required'),
    password: yup.string().required('The password is required')
})
const { errors, handleSubmit } = useForm({
    validationSchema,
    initialValues: {
        username: '',
        password: ''
    }
})
const { value: username} = useField<string>('username')
const { value: password} = useField<string>('password')
const authStore = useAuthStore()
const onSubmit = handleSubmit((values) => {
    authStore.login(values.username, values.password)
    .then(() => {
        console.log("Login Success", authStore.currentUserName, authStore.currentUserAvatar)
        router.push({name: 'medals-view'})
    })
    .catch(() => {
        console.log('Could not log in')
    })
})
</script>
<template>
    <div class="flex flex-1 flex-col justify-center px-6 py-12  lg:px-8">
        <div class="sm:mx-auto sm:w-full sm:max-w-sm rounded-lg shadow-lg p-6 border border-indigo-500/30">
            <img class="mx-auto h-20 w-auto mb-4" src="../assets/olympic.png" alt="Your Company">
            <h2 class="text-center text-2xl font-bold tracking-tight text-white">Sign in to your account</h2>
            <form @submit.prevent="onSubmit" class="space-y-6 mt-8">
                <div>
                    <label for="username" class="block text-sm font-medium text-gray-300">Username</label>
                    <InputText type="text" v-model="username" placeholder="Username" :error="errors['username']" class="mt-1 p-2 focus:ring-2 focus:ring-indigo-500 shadow-sm" />
                </div>
                <div>
                    <label for="password" class="block text-sm font-medium text-gray-300">Password</label>
                    <InputText type="password" v-model="password" placeholder="Password" :error="errors['password']" class="mt-1 p-2 focus:ring-2 focus:ring-indigo-500 shadow-sm" />
                    <div class="flex items-center justify-between mt-2">
                        <a href="#" class="text-sm font-semibold text-indigo-400 hover:text-indigo-300">Forgot password?</a>
                    </div>
                </div>
                <div>
                    <button type="submit" class="flex w-full justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg hover:bg-indigo-500 transition duration-200 focus:ring-2 focus:ring-indigo-400">Sign In</button>
                </div>
            </form>
            <p class="mt-6 text-center text-sm text-gray-400">
                Not a member?
                <a href="#" class="font-semibold text-indigo-400 hover:text-indigo-300">Try to register here</a>
            </p>
        </div>
    </div>
</template>
