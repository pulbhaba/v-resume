<template>
  <CvSection :title="title" :content="content" />
</template>

<script setup>
import CvSection from './CvSection.vue'

defineProps({
  title: String,
  content: String
})
</script>
