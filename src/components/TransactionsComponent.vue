<script setup lang="ts">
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
import { Inbox } from '@lucide/vue'
// const invoices = [
//   {
//     id: 1,
//     Data: '01/01/2024',
//     Tipo: 'Crédito',
//     Valor: 'R$ 250,00',
//     Saldo: 'R$ 250,00',
//   },
// ]

defineProps<{
  transactions: any[]
  pagination: {
    current_page: number
    per_page: number
    last_page: number
    total: number
  }
}>()
</script>

<template>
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
          {{ transaction.Data }}
        </TableCell>
        <TableCell>{{ transaction.Tipo }}</TableCell>
        <TableCell>{{ transaction.Valor }}</TableCell>
        <TableCell class="text-right">
          {{ transaction.Saldo }}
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
            :default-page="pagination.current_page"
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
