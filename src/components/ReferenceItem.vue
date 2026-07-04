<template>
  <div class="reference-item mb-2 break-inside-avoid">
    <div class="flex justify-between items-baseline">
      <span class="text-sm font-bold text-gray-900">{{ item.name }}</span>
      <span v-if="item.phone" class="text-xs text-gray-500 font-medium">Phone: {{ item.phone }}</span>
    </div>
    <div class="flex justify-between items-baseline">
      <span class="text-xs text-gray-700 italic">{{ item.position }}</span>
      <span class="text-xs text-gray-600">{{ item.email }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
export interface ReferenceItem {
  name: string
  position: string
  email: string
  phone?: string
}

defineProps<{
  item: ReferenceItem
}>()
</script>

<style scoped>
.reference-item {
  page-break-inside: avoid;
}
</style>
