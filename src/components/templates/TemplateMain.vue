<script setup lang="ts">
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'

import SidebarComponent from '@/components/SidebarComponent.vue'
</script>

<template>
  <SidebarProvider>
    <SidebarComponent />

    <main class="w-full">
      <SidebarTrigger />
      <div class="p-4">
        <slot />
      </div>
    </main>
  </SidebarProvider>
</template>
