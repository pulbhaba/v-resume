<template>
  <section class="mb-4 break-inside-avoid">
    <h2 class="text-base font-bold uppercase border-b border-gray-300 mb-1 pb-1">{{ title }}</h2>
    <div class="space-y-1">
      <div v-for="skillGroup in data" :key="skillGroup.category" class="text-xs">
        <span class="font-bold">{{ skillGroup.category }}:</span>
        <span class="ml-1 text-gray-700">{{ skillGroup.items.join(', ') }}</span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface SkillGroup {
  category: string;
  items: string[];
}

defineProps<{
  title?: string
  data?: SkillGroup[]
}>()
</script>
