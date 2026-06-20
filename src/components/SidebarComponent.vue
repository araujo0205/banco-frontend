<script setup lang="ts">
import { Calendar, Home, BanknoteArrowDown, BanknoteArrowUp, History, Landmark, LogOut } from '@lucide/vue'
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
              <SidebarMenuButton as-child :tooltip="item.title">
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
          <router-link to="/logout">
            <LogOut />
            <span>Sair</span>
          </router-link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarFooter>
  </Sidebar>
</template>