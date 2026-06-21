<script setup lang="ts">
import 'vue-sonner/style.css'

import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'

import SidebarComponent from '@/components/SidebarComponent.vue'
import { Separator } from '@/components/ui/separator'
import { Toaster } from '@/components/ui/sonner'
</script>

<template>
  <SidebarProvider>
    <SidebarComponent />
    <main class="w-full">
      <div class="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger class="-ml-1" />
        <Separator orientation="vertical" class="mx-2 data-[orientation=vertical]:h-4" />
        <h1 class="text-base font-medium">
          {{ $route.meta.title }}
        </h1>
      </div>

      <div class="p-4">
        <slot />
      </div>
    </main>
    <Toaster />
  </SidebarProvider>
</template>
