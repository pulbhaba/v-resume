<template>
  <section v-if="isColumn" class="mb-4 break-inside-avoid">
    <h2 v-if="title" class="text-base font-bold uppercase border-b border-gray-300 mb-1 pb-1">{{ title }}</h2>
    <div class="flex flex-col gap-y-1 text-xs text-gray-700">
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
  </section>
  <div v-else class="flex flex-wrap gap-x-6 gap-y-2 text-sm mb-6 text-gray-700">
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
  },
  title: String, // Added to match other sections if needed
  isColumn: {
    type: Boolean,
    default: false
  }
})
</script>
