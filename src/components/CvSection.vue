<template>
  <section class="mb-4 break-inside-auto">
    <h2 class="text-base font-bold uppercase border-b border-gray-300 mb-1 pb-1">{{ title }}</h2>
    <div class="prose max-w-none leading-relaxed" :class="fontSize || 'text-xs'" v-html="htmlContent"></div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { marked } from 'marked'

interface CvSectionContent {
  text?: string;
}

const props = defineProps<{
  title?: string;
  content?: string | CvSectionContent;
  fontSize?: string;
}>()

const htmlContent = computed(() => {
  const text = typeof props.content === 'object' && props.content !== null && 'text' in props.content 
    ? props.content.text 
    : props.content
  return marked(text?.toString() || '')
})
</script>
