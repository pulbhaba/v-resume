<template>
  <CvSection :title="title" :content="content" class="experience-section" />
</template>

<script setup>
import CvSection from './CvSection.vue'

defineProps({
  title: String,
  content: String
})
</script>

<style>
.experience-section .prose h3 {
  @apply flex justify-between items-baseline flex-wrap;
}
</style>
