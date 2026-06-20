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
const invoices = [
  {
    id: 1,
    Data: '01/01/2024',
    Tipo: 'Crédito',
    Valor: 'R$ 250,00',
    Saldo: 'R$ 250,00',
  },
  {
    id: 2,
    Data: '02/01/2024',
    Tipo: 'Débito',
    Valor: 'R$ 150,00',
    Saldo: 'R$ 100,00',
  },
  {
    id: 3,
    Data: '03/01/2024',
    Tipo: 'Débito',
    Valor: 'R$ 350,00',
    Saldo: 'R$ 0,00',
  },
  {
    id: 4,
    Data: '04/01/2024',
    Tipo: 'Crédito',
    Valor: 'R$ 450,00',
    Saldo: 'R$ 450,00',
  },
  {
    id: 5,
    Data: '05/01/2024',
    Tipo: 'Crédito',
    Valor: 'R$ 550,00',
    Saldo: 'R$ 550,00',
  },
  {
    id: 6,
    Data: '06/01/2024',
    Tipo: 'Débito',
    Valor: 'R$ 200,00',
    Saldo: 'R$ 350,00',
  },
  {
    id: 7,
    Data: '07/01/2024',
    Tipo: 'Débito',
    Valor: 'R$ 300,00',
    Saldo: 'R$ 50,00',
  },
]
</script>

<template>
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Data</TableHead>
        <TableHead>Tipo</TableHead>
        <TableHead>Valor</TableHead>
        <TableHead class="text-right">
          Saldo
        </TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow v-for="invoice in invoices" :key="invoice.id">
        <TableCell class="font-medium">
          {{ invoice.Data }}
        </TableCell>
        <TableCell>{{ invoice.Tipo }}</TableCell>
        <TableCell>{{ invoice.Valor }}</TableCell>
        <TableCell class="text-right">
          {{ invoice.Saldo }}
        </TableCell>
      </TableRow>
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableCell colspan="4">
          <Pagination v-slot="{ page }" :items-per-page="10" :total="50" :default-page="2">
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
