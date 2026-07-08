<template>
  <CvLayout>
    <div class="mb-4 no-print flex justify-end gap-2">
      <button 
        v-for="name in availableLayouts"
        :key="name"
        @click="currentLayoutName = name" 
        class="text-xs px-2 py-1 rounded transition-colors capitalize"
        :class="currentLayoutName === name ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300'"
      >
        {{ name }}
      </button>
    </div>

    <CvRenderer 
      :template="currentLayout" 
      :contentMap="contentMap"
      :class="{ 'text-sm': currentLayoutName === 'professional' }"
    />
  </CvLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import CvLayout from './layouts/CvLayout.vue'
import CvRenderer from './components/CvRenderer.vue'
import type { LayoutConfig } from './types'

// Import content
import headerData from '@data/header.yml'
import contactData from '@data/contact.yml'
import sectionsConfig from '@data/sections.yml'
import summaryYaml from '@data/summary.yml'
import experienceYaml from '@data/experience.yml'
import educationYaml from '@data/education.yml'
import skillsYaml from '@data/skills.yml'
import achievementsYaml from '@data/achievements.yml'
import referencesYaml from '@data/references.yml'

const contentMap = computed(() => ({
  header: headerData,
  contact: contactData,
  summary: summaryYaml,
  experience: experienceYaml,
  education: educationYaml,
  skills: skillsYaml,
  achievements: achievementsYaml,
  references: referencesYaml,
}))

const config = computed(() => sectionsConfig as unknown as LayoutConfig)
const availableLayouts = computed(() => Object.keys(config.value.templates))

// Check URL query parameters for layout
const urlParams = new URLSearchParams(window.location.search)
const queryLayout = urlParams.get('layout')
const defaultLayout = config.value.layout || 'classic'
const initialLayout = (queryLayout && availableLayouts.value.includes(queryLayout)) 
  ? queryLayout 
  : defaultLayout

const currentLayoutName = ref<string>(initialLayout)
const currentLayout = computed(() => config.value.templates[currentLayoutName.value])
</script>
