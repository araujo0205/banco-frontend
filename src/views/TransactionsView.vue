<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import TemplateMain from '@/components/templates/TemplateMain.vue'
import TransactionsComponent from '@/components/TransactionsComponent.vue'
import { list } from '@/composables/Transactions'

const pagination = ref({
  current_page: 1,
  per_page: 10,
  last_page: 0,
  total: 0,
})
const transactions = ref([])
onMounted(() => {
  list()
    .then((response) => {
      console.log('Transactions:', response)
      transactions.value = response.data
      pagination.value = response.pagination
    })
    .catch((error) => {
      console.error('Error fetching transactions:', error)
    })
})

const filterTransactions = ref({
  type: '',
  dateRange: {
    start: null,
    end: null,
  },
})

const mountFilters = () => {
  const filters = {}
  if (filterTransactions.value.type && filterTransactions.value.type !== 'all') {
    filters['filter[type]'] = filterTransactions.value.type
  }

  if (filterTransactions.value.dateRange.start && filterTransactions.value.dateRange.end) {
    filters['filter[created_at_between]'] =
      filterTransactions.value.dateRange.start.toString() +
      ',' +
      filterTransactions.value.dateRange.end.toString()
  }

  filters['page'] = pagination.value.current_page

  console.log('Filtros aplicados:', filters)

  list(filters)
    .then((response) => {
      console.log('Transações filtradas:', response)
      transactions.value = response.data
      pagination.value = response.pagination
    })
    .catch((error) => {
      console.error('Erro ao buscar transações filtradas:', error)
    })
}
watch(filterTransactions.value, () => {
  pagination.value.current_page = 1
  mountFilters()
})

const updatePagination = (newPagination) => {
  pagination.value = newPagination
  mountFilters()
}
</script>

<template>
  <main>
    <template-main>
      <transactions-component
        :transactions="transactions"
        :pagination="pagination"
        v-model:filter="filterTransactions"
        @updatePagination="updatePagination"
      />
    </template-main>
  </main>
</template>
