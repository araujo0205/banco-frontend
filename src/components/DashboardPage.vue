<script setup lang="ts">
import TemplateMain from '@/components/templates/TemplateMain.vue'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle, ItemSeparator, ItemGroup, ItemMedia } from '@/components/ui/item'
import { Button } from '@/components/ui/button'
import { TrendingUp, TrendingDown, TrendingUpDown } from '@lucide/vue'
</script>


<template>
      <div class="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-3 lg:px-6 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
        <Card>
          <CardHeader>
            <CardDescription>Saldo</CardDescription>
            <CardTitle class="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              $1,250.00
            </CardTitle>
            <CardAction>
              <TrendingUpDown class=""/>
            </CardAction>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Depositado</CardDescription>
            <CardTitle class="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              $1,250.00 
            </CardTitle>
            <CardAction>
              <TrendingUp class="mr-2 text-green-500" />
            </CardAction>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Sacado</CardDescription>
            <CardTitle class="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              $1,250.00
            </CardTitle>
            <CardAction>
              <TrendingDown class="mr-2 text-red-500" />
            </CardAction>
          </CardHeader>
        </Card>
      </div>
      <div class="p-4">
        <ItemGroup>
          <Item>
            <ItemMedia>
              <TrendingUp class="text-green-500" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Depósito de R$ 500,00</ItemTitle>
              <ItemDescription>20 de Junho, 2024</ItemDescription>
            </ItemContent>
            <ItemActions>
              Saldo: R$ 500,00
            </ItemActions>
          </Item>
          <ItemSeparator />
          <Item>
            <ItemMedia>
              <TrendingUp class="text-green-500" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Saque de R$ 200,00</ItemTitle>
              <ItemDescription>18 de Junho, 2024</ItemDescription>
            </ItemContent>
            <ItemActions>
              <TrendingDown class="text-red-500" />
            </ItemActions>
          </Item>
          <ItemSeparator />
          <Item>
            <ItemContent>
              <ItemTitle>Depósito de R$ 300,00</ItemTitle>
              <ItemDescription>15 de Junho, 2024</ItemDescription>
            </ItemContent>
            <ItemActions>
              <TrendingUp class="text-green-500" />
            </ItemActions>
          </Item>
          <ItemSeparator />
          <Item>
            <ItemContent>
              <ItemTitle>Saque de R$ 200,00</ItemTitle>
              <ItemDescription>18 de Junho, 2024</ItemDescription>
            </ItemContent>
            <ItemActions>
              <TrendingDown class="text-red-500" />
            </ItemActions>
          </Item>
          <ItemSeparator />
          <Item>
            <ItemContent>
              <ItemTitle>Depósito de R$ 300,00</ItemTitle>
              <ItemDescription>15 de Junho, 2024</ItemDescription>
            </ItemContent>
            <ItemActions>
              <TrendingUp class="text-green-500" />
            </ItemActions>
          </Item>
        </ItemGroup>
      <Button variant="outline" class="w-full mt-4">Ver mais</Button>
      </div>
</template>