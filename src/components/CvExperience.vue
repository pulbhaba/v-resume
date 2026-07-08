<template>
  <section class="mb-4 break-inside-auto experience-section">
    <h2 class="text-base font-bold uppercase border-b border-gray-300 mb-2 pb-1">{{ title }}</h2>
    <div class="space-y-4">
      <ExperienceItemComponent
        v-for="(item, index) in data"
        :key="index"
        :item="item"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import ExperienceItemComponent from './CvExperienceItem.vue'
import type { ExperienceItem } from '../types'

defineProps<{
  title?: string
  data?: ExperienceItem[]
}>()
</script>
