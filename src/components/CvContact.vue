<template>
  <div class="flex flex-wrap gap-x-6 gap-y-2 text-sm mb-6 text-gray-700">
    <div v-if="data.email" class="flex items-center gap-1">
      <span class="font-bold">Email:</span> {{ data.email }}
    </div>
    <div v-if="data.phone" class="flex items-center gap-1">
      <span class="font-bold">Phone:</span> {{ data.phone }}
    </div>
    <div v-if="data.location" class="flex items-center gap-1">
      <span class="font-bold">Location:</span> {{ data.location }}
    </div>
    <div v-if="data.linkedin" class="flex items-center gap-1">
      <span class="font-bold">LinkedIn:</span> {{ data.linkedin }}
    </div>
    <div v-if="data.github" class="flex items-center gap-1">
      <span class="font-bold">GitHub:</span> {{ data.github }}
    </div>
    <div v-if="data.website" class="flex items-center gap-1">
      <span class="font-bold">Website:</span> {{ data.website }}
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  data: {
    type: Object,
    required: true
  }
})
</script>
