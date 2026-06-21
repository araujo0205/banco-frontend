<script setup lang="ts">
import { Home, BanknoteArrowDown, BanknoteArrowUp, History, Landmark, LogOut } from '@lucide/vue'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from '@/components/ui/sidebar'
import Button from './ui/button/Button.vue'
import api from '@/services/api.ts'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const items = [
  {
    title: 'Dashboard',
    url: '/',
    icon: Home,
  },
  {
    title: 'Saque',
    url: '/saque',
    icon: BanknoteArrowDown,
  },
  {
    title: 'Depósito',
    url: '/deposito',
    icon: BanknoteArrowUp,
  },
  {
    title: 'Transações',
    url: '/transacoes',
    icon: History,
  },
]

const logout = () => {
  api.post('/logout').then(async () => {
    await authStore.clearAuth()
    router.push({ name: 'login' })
  })
}

const isCurrentUrl = (url: string) => {
  console.log('Current route:', route.path)
  return route.path === url
}
</script>

<template>
  <Sidebar collapsible="icon">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton as-child>
            <router-link to="/">
              <Landmark />
              <span>Banco</span>
            </router-link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>

    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in items" :key="item.title">
              <SidebarMenuButton as-child :tooltip="item.title" :is-active="isCurrentUrl(item.url)">
                <router-link :to="item.url">
                  <component :is="item.icon" />
                  <span>{{ item.title }}</span>
                </router-link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>

    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton as-child tooltip="Sair">
            <Button variant="outline" class="w-full" @click="logout">
              <LogOut />
              <span>Sair</span>
            </Button>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  </Sidebar>
</template>
