<template>
  <div class="experience-item break-inside-avoid">
    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-baseline flex-wrap mb-1">
      <div class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
        <span class="text-sm font-bold text-gray-900 leading-tight">{{ item.role }}</span>
        <span class="text-xs text-gray-600">{{ item.company }}</span>
      </div>
      <div class="flex flex-row sm:flex-col items-baseline sm:items-end gap-2 sm:gap-0 mt-0.5 sm:mt-0">
        <span class="text-[10px] sm:text-xs text-gray-500 font-medium whitespace-nowrap">{{ item.period }}</span>
        <span v-if="item.location" class="text-[10px] text-gray-400 italic">{{ item.location }}</span>
      </div>
    </div>
    
    <ul v-if="item.responsibilities && item.responsibilities.length" class="list-disc list-outside ml-4 space-y-0.5 mb-2">
      <li v-for="(resp, rIndex) in item.responsibilities" :key="rIndex" class="text-[10px] text-gray-700 leading-snug">
        {{ resp }}
      </li>
    </ul>

    <div v-if="item.technologies && item.technologies.length" class="flex flex-wrap gap-1">
      <span v-for="(tech, tIndex) in item.technologies" :key="tIndex" 
        class="text-[9px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
        {{ tech }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ExperienceItem } from '../types'

defineProps<{
  item: ExperienceItem
}>()
</script>

<style scoped>
</style>
