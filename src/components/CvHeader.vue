<template>
  <header class="border-b-2 border-gray-900 pb-2 mb-4 flex justify-between items-center">
    <div class="flex-grow">
      <h1 class="text-3xl font-extrabold uppercase tracking-tight">{{ data.name }}</h1>
      <p class="text-lg text-gray-700 font-medium">{{ data.title }}</p>
    </div>
    <div v-if="data.photo" class="ml-4 flex-shrink-0">
      <img :src="data.photo" :alt="data.name" class="w-24 h-24 object-cover rounded shadow-sm border border-gray-200" />
    </div>
  </header>
</template>

<script setup lang="ts">
import type { HeaderData } from '../types'

defineProps<{
  data: HeaderData
}>()
</script>
