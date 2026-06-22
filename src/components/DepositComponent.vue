<script setup lang="ts">
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useCurrencyInput } from 'vue-currency-input'

import { toast } from 'vue-sonner'
import { create } from '@/composables/Transactions'

const { inputRef, formattedValue, numberValue, setValue } = useCurrencyInput({
  currency: 'BRL',
  hideCurrencySymbolOnFocus: false,
  hideGroupingSeparatorOnFocus: false,
  precision: 2,
  valueRange: { min: 0 },
  autoDecimalDigits: true,
})

const onSubmit = async () => {
  try {
    await create({ value: numberValue.value, type: 'deposit' })
    toast.success(`Depósito de ${formattedValue.value} realizado com sucesso!`)
    setValue(0) 
  } catch (error) {
    console.error('Erro ao realizar depósito:', error)
    toast.error('Erro ao realizar depósito')
  }
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center">
    <div class="grid w-full max-w-sm gap-6">
      <div class="flex flex-col space-y-1.5">
        <Label for="amount">Valor</Label>
        <Input v-model="formattedValue" ref="inputRef" type="text" placeholder="R$ 0,00" />
      </div>
      <Button @click="onSubmit" class="w-full mt-4">Realizar Depósito</Button>
    </div>
  </div>
</template>
