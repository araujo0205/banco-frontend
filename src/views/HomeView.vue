<script setup lang="ts">
import { onMounted, ref } from 'vue'
import TemplateMain from '@/components/templates/TemplateMain.vue'
import DashboardPage from '@/components/DashboardPage.vue'
import api from '@/services/api'
import { list } from '@/composables/Transactions'
const balance = ref(0)
const totalWithdrawn = ref(0)
const totalDeposit = ref(0)
onMounted(() => {
  api
    .get('/account')
    .then((response) => {
      balance.value = response.data.balance
      totalWithdrawn.value = response.data.total_withdrawal
      totalDeposit.value = response.data.total_deposit
    })
    .catch((error) => {
      console.error('Error fetching transactions:', error)
    })

  list()
    .then((data) => {
      console.log('Transactions:', data)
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
      />
    </template-main>
  </main>
</template>
