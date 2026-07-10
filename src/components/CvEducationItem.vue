<template>
  <div class="education-item break-inside-avoid">
    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-baseline flex-wrap">
      <span class="text-sm font-bold text-gray-900 leading-tight">{{ item.school }}</span>
      <div class="flex flex-row sm:flex-col items-baseline sm:items-end gap-2 sm:gap-0 mt-0.5 sm:mt-0">
        <span class="text-[10px] sm:text-xs text-gray-500 font-medium whitespace-nowrap">{{ item.period }}</span>
        <span v-if="item.location" class="text-[10px] text-gray-400 italic">{{ item.location }}</span>
      </div>
    </div>
    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-baseline flex-wrap mb-1">
      <span class="text-xs text-gray-700 italic">{{ item.course }}</span>
      <span v-if="item.gpa" class="text-[10px] sm:text-xs text-gray-600">GPA: {{ item.gpa }}</span>
    </div>
    <ul v-if="item.details && item.details.length" class="list-disc list-outside ml-4 space-y-0.5 mb-2">
      <li v-for="(detail, dIndex) in item.details" :key="dIndex" class="text-[10px] text-gray-700 leading-snug">
        {{ detail }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { EducationItem } from '../types'

defineProps<{
  item: EducationItem
}>()
</script>

<style scoped>
</style>
