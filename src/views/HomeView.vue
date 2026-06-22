<script setup lang="ts">
import { onMounted, ref } from 'vue'
import TemplateMain from '@/components/templates/TemplateMain.vue'
import DashboardPage from '@/components/DashboardPage.vue'
import api from '@/services/api'
import { list } from '@/composables/Transactions'
import { getAccount } from '@/composables/Account'

const balance = ref(0)
const totalWithdrawn = ref(0)
const totalDeposit = ref(0)
const transactions = ref([])

onMounted(() => {
  getAccount()
    .then((response) => {
      balance.value = response.balance
      totalWithdrawn.value = response.totalWithdrawal
      totalDeposit.value = response.totalDeposit
    })
    .catch((error) => {
      console.error('Error fetching transactions:', error)
    })

  list({ per_page: 5 })
    .then((response) => {
      transactions.value = response.data
    })
    .catch((error) => {
      console.error('Error fetching transactions:', error)
    })
})
</script>

<template>
  <main>
    <template-main>
      <dashboard-page
        :balance="balance"
        :total-withdrawn="totalWithdrawn"
        :total-deposit="totalDeposit"
        :transactions="transactions"
      />
    </template-main>
  </main>
</template>
