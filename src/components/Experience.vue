<template>
  <section class="mb-4 break-inside-avoid experience-section">
    <h2 class="text-base font-bold uppercase border-b border-gray-300 mb-2 pb-1">{{ title }}</h2>
    <div class="space-y-4">
      <div v-for="(item, index) in experience" :key="index" class="experience-item">
        <div class="flex justify-between items-baseline flex-wrap mb-1">
          <div class="flex items-baseline gap-2">
            <span class="text-sm font-bold text-gray-900">{{ item.role }}</span>
            <span class="text-xs text-gray-600">{{ item.company }}</span>
          </div>
          <span class="text-xs text-gray-500 font-medium">{{ item.period }}</span>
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
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface ExperienceItem {
  role: string
  company: string
  period: string
  responsibilities?: string[]
  technologies?: string[]
}

const props = defineProps({
  title: String,
  content: [String, Array]
})

const experience = computed<ExperienceItem[]>(() => {
  return Array.isArray(props.content) ? props.content as ExperienceItem[] : []
})
</script>

<style scoped>
.experience-item {
  page-break-inside: avoid;
}
</style>
