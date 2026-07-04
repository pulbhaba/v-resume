<template>
  <section v-if="isColumn" class="mb-4 break-inside-avoid">
    <h2 v-if="title" class="text-base font-bold uppercase border-b border-gray-300 mb-1 pb-1">{{ title }}</h2>
    <div class="flex flex-col gap-y-1 text-xs text-gray-700">
      <div v-for="item in data.items" :key="item.label" class="flex items-center gap-1">
        <span v-if="item.label" class="font-bold" :class="{ 'min-w-[4.5rem]': data.align }">{{ item.label }}:</span>
        <span>{{ item.value }}</span>
      </div>
    </div>
  </section>
  <div v-else class="flex flex-wrap gap-x-6 gap-y-2 text-sm mb-6 text-gray-700">
    <div v-for="item in data.items" :key="item.label" class="flex items-center gap-1">
      <span v-if="item.label" class="font-bold">{{ item.label }}:</span>
      <span>{{ item.value }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  data: {
    type: Object,
    required: true
  },
  title: String, // Added to match other sections if needed
  isColumn: {
    type: Boolean,
    default: false
  }
})
</script>
