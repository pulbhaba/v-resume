<template>
  <div class="reference-item mb-2 break-inside-avoid">
    <div class="flex justify-between items-baseline">
      <span class="text-sm font-bold text-gray-900">{{ item.name }}</span>
      <span v-if="item.phone" class="text-xs text-gray-500 font-medium">Phone: {{ item.phone }}</span>
    </div>
    <div class="flex justify-between items-baseline">
      <div class="flex items-baseline gap-1">
        <span class="text-xs text-gray-700 italic">{{ item.position }}</span>
        <span v-if="item.company" class="text-[10px] text-gray-500">at {{ item.company }}</span>
      </div>
      <span class="text-xs text-gray-600">{{ item.email }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ReferenceItem } from '../types'

defineProps<{
  item: ReferenceItem
}>()
</script>

<style scoped>
</style>
