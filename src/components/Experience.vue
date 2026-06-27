<template>
  <CvSection :title="title" :content="content" class="experience-section" />
</template>

<script setup lang="ts">
import CvSection from './CvSection.vue'

defineProps({
  title: String,
  content: String
})
</script>

<style>
@reference "tailwindcss";

.experience-section .prose h3 {
  @apply flex justify-between items-baseline flex-wrap text-sm;
}
</style>
