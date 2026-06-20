<script setup lang="ts">
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useCurrencyInput } from 'vue-currency-input'

const { inputRef, formattedValue, numberValue, setValue } = useCurrencyInput({
  currency: 'BRL',
  hideCurrencySymbolOnFocus: false,
  hideGroupingSeparatorOnFocus: false,
  precision: 2, 
  valueRange: { min: 0 }, 
  autoDecimalDigits: true
})

</script>

<template>
  <div class="flex min-h-screen items-center justify-center">
    <div class="grid w-full max-w-sm gap-6">
      <div class="flex flex-col space-y-1.5">
        <Label for="amount">Valor</Label>
        <Input v-model="formattedValue" ref="inputRef" type="text" placeholder="R$ 0,00" />
      </div>
      <Button class="w-full mt-4">Realizar Depósito</Button>
    </div>
  </div>
</template>
