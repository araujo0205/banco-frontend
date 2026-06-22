<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import { Inbox } from '@lucide/vue'
import formatCurrency from '@/composables/FormatCurrenct'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { RangeCalendar } from '@/components/ui/range-calendar'
import { CalendarIcon } from '@lucide/vue'
import type { DateValue } from '@internationalized/date'
import { DateFormatter, getLocalTimeZone, today } from '@internationalized/date'
import { S } from 'vue-router/dist/index-BQLwgiyK.js'

const defaultPlaceholder = today(getLocalTimeZone())


const dateRange = ref({})

const df = new DateFormatter('en-US', {
  dateStyle: 'long',
})
// const invoices = [
//   {
//     id: 1,
//     Data: '01/01/2024',
//     Tipo: 'Crédito',
//     Valor: 'R$ 250,00',
//     Saldo: 'R$ 250,00',
//   },
// ]

const props = defineProps<{
  transactions: any[]
  pagination: {
    current_page: number
    per_page: number
    last_page: number
    total: number
  },
  filter: {
    type: string,
    dateRange: {
      start: DateValue | null,
      end: DateValue | null,
    }
  }
}>()

const translateType = (type: string) => {
  switch (type) {
    case 'deposit':
      return 'Depósito'
    case 'withdrawal':
      return 'Saque'
    default:
      return type
  }
}

const formatDateTime = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const formatDate = (date: Date) => {
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

const emit = defineEmits(['update:filter', 'updatePagination'])

const updatePage = (page: number) => {
  emit('updatePagination', { ...props.pagination, current_page: page })
}
</script>

<template>
  <div class="flex flex-col gap-4 mb-4 md:flex-row md:items-center py-4">
    <Select v-model="filter.type" >
      <SelectTrigger class="w-full md:flex-1">
        <SelectValue placeholder="Filtrar por tipo de transação" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Tipo de Transação</SelectLabel>
          <SelectItem value="all">Todos</SelectItem>
          <SelectItem value="deposit">Depósitos</SelectItem>
          <SelectItem value="withdrawal">Saques</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
    <Popover v-slot="{ close }">
      <PopoverTrigger as-child>
        <Button variant="outline" class="w-full md:flex-2">
          <CalendarIcon />
          {{
            props.filter.dateRange.start && props.filter.dateRange.end
              ? formatDate(props.filter.dateRange.start.toDate()) +
                ' - ' +
                formatDate(props.filter.dateRange.end.toDate())
              : 'Escolher período'
          }}
        </Button>
      </PopoverTrigger>
      <PopoverContent class="w-auto p-0" align="start">
        <RangeCalendar
          v-model="props.filter.dateRange"
          class="rounded-md border shadow-sm"
          :number-of-months="2"
          locale="pt-BR"
          disable-days-outside-current-view
        />
      </PopoverContent>
    </Popover>
  </div>
  <Empty v-if="transactions.length === 0">
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <Inbox />
      </EmptyMedia>
      <EmptyTitle> Não há transações </EmptyTitle>
    </EmptyHeader>
  </Empty>
  <Table v-else>
    <TableHeader>
      <TableRow>
        <TableHead>Data</TableHead>
        <TableHead>Tipo</TableHead>
        <TableHead>Valor</TableHead>
        <TableHead class="text-right"> Saldo </TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow v-for="transaction in transactions" :key="transaction.id">
        <TableCell class="font-medium">
          {{ formatDateTime(transaction.createdAt) }}
        </TableCell>
        <TableCell>{{ translateType(transaction.type) }}</TableCell>
        <TableCell>{{ formatCurrency(transaction.value) }}</TableCell>
        <TableCell class="text-right">
          {{ formatCurrency(transaction.balanceAfter) }}
        </TableCell>
      </TableRow>
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableCell colspan="4">
          <Pagination
            v-slot="{ page }"
            :items-per-page="pagination.per_page"
            :total="pagination.total"
            v-model:page="pagination.current_page"
            @update:page="(page) => updatePage(page)"
          >
            <PaginationContent v-slot="{ items }">
              <PaginationPrevious />

              <template v-for="(item, index) in items" :key="index">
                <PaginationItem
                  v-if="item.type === 'page'"
                  :value="item.value"
                  :is-active="item.value === page"
                >
                  {{ item.value }}
                </PaginationItem>
              </template>

              <PaginationNext />
            </PaginationContent>
          </Pagination>
        </TableCell>
      </TableRow>
    </TableFooter>
  </Table>
</template>
