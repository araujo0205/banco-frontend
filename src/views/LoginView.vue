<script setup lang="ts">
import 'vue-sonner/style.css'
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
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/composables/auth'
import { useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
import { toast } from 'vue-sonner'
import { Toaster } from '@/components/ui/sonner'

const router = useRouter()
const { login } = useAuth()

const loginSchema = z.object({
  email: z.string().email({ message: 'Endereço de email inválido' }),
  password: z.string().min(6, { message: 'A senha deve ter pelo menos 6 caracteres' }),
})

const form = useForm({
  validationSchema: toTypedSchema(loginSchema),
  initialValues: {
    email: 'admin@admin.com',
    password: 'password',
  },
})

const onSubmit = form.handleSubmit((data) => {
  login(data.email, data.password)
    .then(() => {
      toast.success('Login bem-sucedido!')
      router.push({ name: 'home' })
    })
    .catch((error) => {
      console.error('Login failed:', error)
      toast.error('Falha no login. Verifique suas credenciais e tente novamente.')
    })
})
</script>

<template>
  <div>
    <main class="flex min-h-screen items-center justify-center">
      <Card class="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Faça login</CardTitle>
          <CardDescription> Insira seu email abaixo para fazer login na sua conta </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-login" @submit="onSubmit">
            <FormField v-slot="{ componentField }" name="email">
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="m@example.com" v-bind="componentField" />
                </FormControl>
                <FormMessage />
              </FormItem>
            </FormField>
            <FormField v-slot="{ componentField }" name="password">
              <FormItem>
                <FormLabel>Senha</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="********" v-bind="componentField" />
                </FormControl>
                <FormMessage />
              </FormItem>
            </FormField>
          </form>
        </CardContent>
        <CardFooter class="flex flex-col gap-2">
          <Button type="submit" form="form-login" class="w-full"> Login </Button>
          <div class="text-center">
            <router-link :to="{ name: 'register' }">Não tem uma conta? Cadastre-se</router-link>
          </div>
        </CardFooter>
      </Card>
    </main>
    <Toaster position="top-center" />
  </div>
</template>
