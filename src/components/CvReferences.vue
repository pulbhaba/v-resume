<template>
  <section class="mb-4 break-inside-avoid references-section">
    <h2 class="text-base font-bold uppercase border-b border-gray-300 mb-2 pb-1">{{ title }}</h2>
    <div class="space-y-2">
      <ReferenceItemComponent
        v-for="(item, index) in data"
        :key="index"
        :item="item"
        :fontSize="fontSize"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import ReferenceItemComponent from './CvReferenceItem.vue'
import type { ReferenceItem } from '../types'

defineProps<{
  title?: string
  data?: ReferenceItem[]
  fontSize?: string
}>()
</script>
