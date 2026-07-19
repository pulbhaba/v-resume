<template>
  <section v-if="!(data.wide || isWide)" class="mb-4 break-inside-avoid">
    <h2 v-if="title" class="text-base font-bold uppercase border-b border-gray-300 mb-1 pb-1">{{ title }}</h2>
    <div class="flex flex-col gap-y-1 text-gray-700" :class="fontSize || 'text-xs'">
      <div v-for="item in data.items" :key="item.label" class="grid grid-cols-[auto_1fr] gap-1 items-start">
        <span v-if="item.label" class="font-bold whitespace-nowrap min-w-18">{{ item.label }}:</span>
        <div class="wrap-break-word">
          <template v-if="Array.isArray(item.value)">
            <div v-for="(val, index) in item.value" :key="index">{{ val }}</div>
          </template>
          <template v-else>
            {{ item.value }}
          </template>
        </div>
      </div>
    </div>
  </section>
  <div v-else class="mb-6 text-gray-700 flex flex-wrap gap-x-8 gap-y-2" :class="fontSize || 'text-sm'">
    <div v-for="item in data.items" :key="item.label" class="grid gap-1 items-start w-full md:min-w-[calc(50%-1rem)] md:max-w-full md:flex-grow" :class="data.align ? 'grid-cols-[6rem_1fr]' : 'grid-cols-[auto_1fr]'">
      <span v-if="item.label" class="font-bold whitespace-nowrap">{{ item.label }}:</span>
      <div class="wrap-break-word">
        <template v-if="Array.isArray(item.value)">
          <div v-for="(val, index) in item.value" :key="index">{{ val }}</div>
        </template>
        <template v-else>
          {{ item.value }}
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ContactData } from '../types'

defineProps<{
  data: ContactData
  title?: string
  isWide?: boolean
  fontSize?: string
}>()
</script>
