<template>
  <header class="border-b-2 border-gray-900 pb-4 mb-4">
    <h1 class="text-4xl font-extrabold uppercase tracking-tight">{{ data.name }}</h1>
    <p class="text-xl text-gray-700 font-medium">{{ data.title }}</p>
  </header>
</template>

<script setup lang="ts">
defineProps({
  data: {
    type: Object,
    required: true
  }
})
</script>
