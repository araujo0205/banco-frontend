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
  Form,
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
const { register } = useAuth()

const registerSchema = z
  .object({
    name: z.string().min(2, { message: 'O nome deve ter pelo menos 2 caracteres' }),
    email: z.string().email({ message: 'Endereço de email inválido' }),
    password: z.string().min(6, { message: 'A senha deve ter pelo menos 6 caracteres' }),
    confirmPassword: z
      .string()
      .min(6, { message: 'A confirmação de senha deve ter pelo menos 6 caracteres' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  })

const form = useForm({
  validationSchema: toTypedSchema(registerSchema),
  initialValues: {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  },
})

const onSubmit = form.handleSubmit((data) => {
  register(data.name, data.email, data.password, data.confirmPassword)
    .then(() => {
      toast.success('Cadastro bem-sucedido!')
      router.push({ name: 'home' })
    })
    .catch((error) => {
      console.error('Cadastro failed:', error)
      toast.error('Falha no cadastro. Verifique os dados e tente novamente.')
    })
})
</script>

<template>
  <div>
    <main class="flex min-h-screen items-center justify-center">
      <Card class="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Cadastre-se</CardTitle>
          <CardDescription> Insira seus dados abaixo para criar uma nova conta </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-register" @submit="onSubmit">
            <FormField v-slot="{ componentField }" name="name">
              <FormItem>
                <FormLabel>Nome</FormLabel>
                <FormControl>
                  <Input placeholder="Seu nome" v-bind="componentField" />
                </FormControl>
                <FormMessage />
              </FormItem>
            </FormField>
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
            <FormField v-slot="{ componentField }" name="confirmPassword">
              <FormItem>
                <FormLabel>Confirmar Senha</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="********" v-bind="componentField" />
                </FormControl>
                <FormMessage />
              </FormItem>
            </FormField>
          </form>
        </CardContent>
        <CardFooter class="flex flex-col gap-2">
          <Button type="submit" form="form-register" class="w-full"> Registrar </Button>
          <div class="text-center">
            <router-link :to="{ name: 'login' }">Já tem uma conta? Faça login</router-link>
          </div>
        </CardFooter>
      </Card>
    </main>
    <Toaster position="top-center" />
  </div>
</template>
