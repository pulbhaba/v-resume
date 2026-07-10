<template>
  <div class="achievement-item">
    <div class="mb-1">
      <div class="text-sm font-bold text-gray-900 leading-tight">{{ item.name }}</div>
      <div class="flex flex-col sm:flex-row sm:justify-between sm:items-baseline flex-wrap">
        <div class="flex flex-col">
          <div class="text-xs text-gray-600">{{ item.institution }}</div>
          <span v-if="item.location" class="text-[10px] text-gray-400 italic">{{ item.location }}</span>
        </div>
        <span class="text-[10px] sm:text-xs text-gray-500 font-medium whitespace-nowrap mt-0.5 sm:mt-0">{{ item.period }}</span>
      </div>
    </div>
    
    <ul v-if="item.achievements && item.achievements.length" class="list-disc list-outside ml-4 space-y-0.5 mb-2">
      <li v-for="(achievement, aIndex) in item.achievements" :key="aIndex" class="text-[10px] text-gray-700 leading-snug">
        {{ achievement }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { AchievementItem } from '../types'

defineProps<{
  item: AchievementItem
}>()
</script>

<style scoped>
</style>
