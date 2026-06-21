<script setup lang="ts">
import { onMounted, ref } from 'vue'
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
</script>

<template>
  <main>
    <template-main>
      <transactions-component :transactions="transactions" :pagination="pagination" />
    </template-main>
  </main>
</template>
