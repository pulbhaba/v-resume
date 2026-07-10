<template>
  <div class="reference-item mb-2 break-inside-avoid" :class="fontSize || 'text-xs'">
    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-x-2">
      <span class="font-bold text-gray-900" :class="fontSize">{{ item.name }}</span>
      <span v-if="item.phone" class="text-gray-500 font-medium whitespace-nowrap" :class="fontSize || 'text-xs'">Phone: {{ item.phone }}</span>
    </div>
    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-x-2">
      <div class="flex items-baseline gap-1">
        <span class="italic text-gray-700">{{ item.position }}</span>
        <span v-if="item.company" class="text-gray-500" :class="fontSize">at {{ item.company }}</span>
      </div>
      <span class="text-gray-600 truncate">{{ item.email }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ReferenceItem } from '@/types'

defineProps<{
  item: ReferenceItem
  fontSize?: string
}>()
</script>

<style scoped>
</style>
