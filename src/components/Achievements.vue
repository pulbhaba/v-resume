<template>
  <CvSection :title="title" :content="content" />
</template>

<script setup lang="ts">
import CvSection from './CvSection.vue'

defineProps({
  title: String,
  content: String
})
</script>
