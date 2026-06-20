<script setup lang="ts">
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import { useAuth } from '@/composables/auth'
import { useRouter } from 'vue-router'

const router = useRouter()
const { login } = useAuth()

const email = ref('')
const password = ref('')
const loginClick = async () => {
  try {
    await login(email.value, password.value)
      .catch((error) => {
        console.error('Login failed:', error)
        throw error
      })
      .then(() => {
        router.push({ name: 'home' })
      })
  } catch (error) {
    console.error('Login failed:', error)
  }
}
</script>

<template>
  <main class="flex min-h-screen items-center justify-center">
    <Card class="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription> Enter your email below to login to your account </CardDescription>
        <CardAction>
          <Button variant="link"> Sign Up </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form>
          <div class="grid w-full items-center gap-4">
            <div class="flex flex-col space-y-1.5">
              <Label for="email">Email</Label>
              <Input v-model="email" id="email" type="email" placeholder="m@example.com" />
            </div>
            <div class="flex flex-col space-y-1.5">
              <div class="flex items-center">
                <Label for="password">Password</Label>
              </div>
              <Input v-model="password" id="password" type="password" />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter class="flex flex-col gap-2">
        <Button @click="loginClick" class="w-full"> Login </Button>
      </CardFooter>
    </Card>
  </main>
</template>
