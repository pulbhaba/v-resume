<template>
  <section class="mb-4 break-inside-avoid">
    <h2 class="text-base font-bold uppercase border-b border-gray-300 mb-1 pb-1">{{ title }}</h2>
    <div class="space-y-1">
      <div v-for="skillGroup in skills" :key="skillGroup.category" class="text-xs">
        <span class="font-bold">{{ skillGroup.category }}:</span>
        <span class="ml-1 text-gray-700">{{ skillGroup.items.join(', ') }}</span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface SkillGroup {
  category: string;
  items: string[];
}

const props = defineProps({
  title: String,
  content: [String, Array]
})

const skills = computed<SkillGroup[]>(() => {
  return Array.isArray(props.content) ? props.content as SkillGroup[] : []
})
</script>
