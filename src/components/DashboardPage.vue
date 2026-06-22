<script setup lang="ts">
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
  ItemSeparator,
  ItemGroup,
  ItemMedia,
} from '@/components/ui/item'
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { Button } from '@/components/ui/button'
import { TrendingUp, TrendingDown, TrendingUpDown, Inbox } from '@lucide/vue'
import formatCurrency from '@/composables/FormatCurrency'
import formatDateTime from '@/composables/FormatDateTime'

defineProps<{
  balance: number
  totalWithdrawn: number
  totalDeposit: number
  transactions: []
}>()
</script>

<template>
  <div
    class="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-3 lg:px-6 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4"
  >
    <Card>
      <CardHeader>
        <CardDescription>Saldo</CardDescription>
        <CardTitle class="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          {{ formatCurrency(balance) }}
        </CardTitle>
        <CardAction>
          <TrendingUpDown class="" />
        </CardAction>
      </CardHeader>
    </Card>
    <Card>
      <CardHeader>
        <CardDescription>Depositado</CardDescription>
        <CardTitle class="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          {{ formatCurrency(totalDeposit) }}
        </CardTitle>
        <CardAction>
          <TrendingUp class="mr-2 text-green-500" />
        </CardAction>
      </CardHeader>
    </Card>
    <Card>
      <CardHeader>
        <CardDescription>Sacado</CardDescription>
        <CardTitle class="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
          {{ formatCurrency(totalWithdrawn) }}
        </CardTitle>
        <CardAction>
          <TrendingDown class="mr-2 text-red-500" />
        </CardAction>
      </CardHeader>
    </Card>
  </div>
  <div class="p-4">
    <ItemGroup>
      <Empty v-if="transactions.length === 0">
        <EmptyMedia>
          <Inbox /> 
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>Não há nenhuma transação</EmptyTitle>
        </EmptyHeader>
      </Empty>
      <Item v-for="(transaction, index) in transactions" :key="index">
        <ItemMedia>
          <component
            :is="transaction.type === 'deposit' ? TrendingUp : TrendingDown"
            :class="transaction.type === 'deposit' ? 'text-green-500' : 'text-red-500'"
          />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{{ transaction.type === 'deposit' ? 'Depósito' : 'Saque' }} de {{ formatCurrency(transaction.value) }}</ItemTitle>
          <ItemDescription>{{ formatDateTime(transaction.createdAt) }}</ItemDescription>
        </ItemContent>
        <ItemActions> Saldo: {{ formatCurrency(transaction.balanceAfter) }} </ItemActions>
      </Item>
      <ItemSeparator />
      
    </ItemGroup>
    <router-link v-if="transactions.length > 0" :to="{ name: 'transactions' }" class="w-full mt-4 inline-block text-center px-4 py-2 rounded">Ver mais</router-link>
  </div>
</template>
