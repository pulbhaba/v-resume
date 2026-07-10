<template>
  <header class="border-b-2 border-gray-900 pb-2 mb-4 flex flex-col md:flex-row justify-between items-center gap-4">
    <div class="flex-grow text-center md:text-left">
      <h1 class="text-2xl md:text-3xl font-extrabold uppercase tracking-tight">{{ data.name }}</h1>
      <p class="text-base md:text-lg text-gray-700 font-medium">{{ data.title }}</p>
    </div>
    <div v-if="data.photo" class="md:ml-4 flex-shrink-0">
      <img :src="data.photo" :alt="data.name" class="w-24 h-24 md:w-28 md:h-28 object-cover rounded shadow-sm border border-gray-200" />
    </div>
  </header>
</template>

<script setup lang="ts">
import type { HeaderData } from '../types'

defineProps<{
  data: HeaderData
}>()
</script>
