<template>
  <CvLayout>
    <div class="mb-4 no-print flex flex-wrap justify-end gap-2">
      <button
        v-for="name in availableDataDirectories"
        v-show="availableDataDirectories.length > 1"
        :key="`data-${name}`"
        @click="currentDataDirectoryName = name"
        class="text-xs px-2 py-1 rounded transition-colors"
        :class="currentDataDirectoryName === name ? 'bg-emerald-700 text-white' : 'bg-gray-200 hover:bg-gray-300'"
      >
        {{ name }}
      </button>
      <button 
        v-for="name in availableLayouts"
        :key="`layout-${name}`"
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

type ResumeData = Record<string, unknown>

const yamlFiles = import.meta.glob('../*data/*.yml', {
  eager: true,
  import: 'default',
}) as Record<string, unknown>

const compareDataDirectoryNames = (left: string, right: string) => {
  if (left === 'data') {
    return -1
  }

  if (right === 'data') {
    return 1
  }

  return left.localeCompare(right)
}

const dataDirectories = Object.entries(yamlFiles).reduce<Record<string, ResumeData>>(
  (directories, [filePath, content]) => {
    const match = filePath.match(/^\.\.\/([^/]+)\/([^/]+)\.yml$/)

    if (!match) {
      return directories
    }

    const [, directoryName, fileName] = match
    directories[directoryName] = directories[directoryName] ?? {}
    directories[directoryName][fileName] = content

    return directories
  },
  {},
)

const urlParams = new URLSearchParams(window.location.search)
const queryDataDirectory = urlParams.get('data')?.trim()
const queryLayout = urlParams.get('layout')?.trim()
const fallbackLayoutConfig: LayoutConfig = { layout: 'ats', templates: {} }

const availableDataDirectories = computed(() =>
  Object.keys(dataDirectories).sort(compareDataDirectoryNames),
)
const currentDataDirectoryName = ref<string>(
  queryDataDirectory && availableDataDirectories.value.includes(queryDataDirectory)
    ? queryDataDirectory
    : availableDataDirectories.value[0] || '',
)
const currentData = computed<ResumeData>(() => dataDirectories[currentDataDirectoryName.value] ?? {})

const contentMap = computed(() => ({
  header: currentData.value.header,
  contact: currentData.value.contact,
  summary: currentData.value.summary,
  experience: currentData.value.experience,
  education: currentData.value.education,
  skills: currentData.value.skills,
  achievements: currentData.value.achievements,
  references: currentData.value.references,
}))

const isLayoutConfig = (value: unknown): value is LayoutConfig =>
  typeof value === 'object' &&
  value !== null &&
  'templates' in value &&
  typeof (value as LayoutConfig).templates === 'object'

const config = computed(() =>
  isLayoutConfig(currentData.value.sections) ? currentData.value.sections : fallbackLayoutConfig,
)
const availableLayouts = computed(() => Object.keys(config.value.templates))
const defaultLayout = computed(() =>
  availableLayouts.value.includes(config.value.layout)
    ? config.value.layout
    : availableLayouts.value[0] || '',
)
const selectedLayoutName = ref<string | undefined>(queryLayout || undefined)
const currentLayoutName = computed({
  get: () =>
    selectedLayoutName.value && availableLayouts.value.includes(selectedLayoutName.value)
      ? selectedLayoutName.value
      : defaultLayout.value,
  set: (layoutName: string) => {
    selectedLayoutName.value = layoutName
  },
})
const currentLayout = computed(() => config.value.templates[currentLayoutName.value])
</script>
