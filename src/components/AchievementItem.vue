<template>
  <div class="achievement-item">
    <div class="flex justify-between items-baseline flex-wrap mb-1">
      <div class="flex items-baseline gap-2">
        <span class="text-sm font-bold text-gray-900">{{ item.name }}</span>
        <span class="text-xs text-gray-600">{{ item.institution }}</span>
      </div>
      <span class="text-xs text-gray-500 font-medium">{{ item.period }}</span>
    </div>
    
    <ul v-if="item.achievements && item.achievements.length" class="list-disc list-outside ml-4 space-y-0.5 mb-2">
      <li v-for="(achievement, aIndex) in item.achievements" :key="aIndex" class="text-[10px] text-gray-700 leading-snug">
        {{ achievement }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
export interface AchievementItem {
  name: string
  institution: string
  period: string
  achievements?: string[]
}

defineProps<{
  item: AchievementItem
}>()
</script>

<style scoped>
.achievement-item {
  page-break-inside: avoid;
}
</style>
