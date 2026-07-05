<template>
  <section class="mb-4 break-inside-avoid">
    <h2 class="text-base font-bold uppercase border-b border-gray-300 mb-1 pb-1">{{ title }}</h2>
    <div class="space-y-1">
      <div v-for="skillGroup in data" :key="skillGroup.category" class="text-xs">
        <span class="font-bold">{{ skillGroup.category }}:</span>
        <span v-if="Array.isArray(skillGroup.items)" class="ml-1 text-gray-700">
          {{ skillGroup.items.map(item => typeof item === 'string' ? item : `${item.name}${item.level ? ` (${item.level})` : ''}`).join(', ') }}
        </span>
        <span v-else class="ml-1 text-gray-700">{{ skillGroup.items }}</span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface SkillItem {
  name: string;
  level?: string;
}

interface SkillGroup {
  category: string;
  items: (string | SkillItem)[] | string;
}

defineProps<{
  title?: string
  data?: SkillGroup[]
}>()
</script>
