<template>
  <section class="mb-6 break-inside-avoid">
    <h2 class="text-xl font-bold uppercase border-b border-gray-300 mb-2 pb-1">{{ title }}</h2>
    <div class="space-y-2">
      <div v-for="skillGroup in skills" :key="skillGroup.category" class="text-sm">
        <span class="font-bold">{{ skillGroup.category }}:</span>
        <span class="ml-1 text-gray-700">{{ skillGroup.items.join(', ') }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: String,
  content: [String, Array]
})

const skills = computed(() => {
  return Array.isArray(props.content) ? props.content : []
})
</script>
