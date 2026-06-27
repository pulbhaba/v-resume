<template>
  <section class="mb-6 break-inside-avoid">
    <h2 class="text-xl font-bold uppercase border-b border-gray-300 mb-2 pb-1">{{ title }}</h2>
    <div class="prose max-w-none text-sm leading-relaxed" v-html="htmlContent"></div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { marked } from 'marked'

const props = defineProps({
  title: String,
  content: {
    type: String,
    default: ''
  }
})

const htmlContent = computed(() => marked(props.content))
</script>
