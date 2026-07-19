<template>
  <header class="border-b-2 border-gray-900 pb-2 mb-4 flex flex-col md:flex-row justify-between items-center gap-4">
    <div class="flex-grow text-center md:text-left">
      <h1 class="text-2xl md:text-3xl font-extrabold uppercase tracking-tight">{{ data.title }}</h1>
      <p class="text-base md:text-lg text-gray-700 font-medium">{{ data.subtitle }}</p>
    </div>
  </header>
</template>

<script setup lang="ts">
import type { HeaderDataAts } from '../types'

defineProps<{
  data: HeaderDataAts
}>()
</script>
