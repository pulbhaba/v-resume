<template>
  <div v-if="Array.isArray(template)">
    <component 
      v-for="section in template" 
      :key="section.id"
      :is="getComponent(section.component)"
      :title="section.title"
      :fontSize="section.fontSize"
      :content="getContent(section.id)"
      :data="getContent(section.id)"
      v-bind="section.props"
    />
  </div>
  <div v-else-if="template" class="space-y-4">
    <div v-if="template.header" class="mb-4">
      <component 
        v-for="section in template.header" 
        :key="section.id"
        :is="getComponent(section.component)"
        :title="section.title"
        :fontSize="section.fontSize"
        :content="getContent(section.id)"
        :data="getContent(section.id)"
        v-bind="section.props"
      />
    </div>
    
    <div v-if="template.left || template.right" class="grid grid-cols-12 gap-8">
      <div v-if="template.left" class="col-span-4">
        <component 
          v-for="section in template.left" 
          :key="section.id"
          :is="getComponent(section.component)"
          :title="section.title"
          :fontSize="section.fontSize"
          :content="getContent(section.id)"
          :data="getContent(section.id)"
          v-bind="section.props"
        />
      </div>
      <div v-if="template.right" :class="template.left ? 'col-span-8 border-l border-gray-200 pl-8' : 'col-span-12'">
        <component 
          v-for="section in template.right" 
          :key="section.id"
          :is="getComponent(section.component)"
          :title="section.title"
          :fontSize="section.fontSize"
          :content="getContent(section.id)"
          :data="getContent(section.id)"
          v-bind="section.props"
        />
      </div>
    </div>

    <!-- Support for other named slots if needed in the future -->
    <div v-for="(sections, name) in otherRegions" :key="name" :class="`region-${name}`">
       <component 
        v-for="section in sections" 
        :key="section.id"
        :is="getComponent(section.component)"
        :title="section.title"
        :fontSize="section.fontSize"
        :content="getContent(section.id)"
        :data="getContent(section.id)"
        v-bind="section.props"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import CvSection from './CvSection.vue'
import Experience from './Experience.vue'
import Education from './Education.vue'
import Skills from './Skills.vue'
import Achievements from './Achievements.vue'
import References from './References.vue'
import CvContact from './CvContact.vue'
import CvHeader from './CvHeader.vue'
import type { SectionConfig, TemplateStructure } from '../types'

import type { Component } from 'vue'

const props = defineProps<{
  template: SectionConfig[] | TemplateStructure;
  contentMap: Record<string, unknown>;
}>()

const componentMap: Record<string, Component> = {
  CvSection,
  Experience,
  Education,
  Skills,
  Achievements,
  References,
  CvContact,
  CvHeader
}

const otherRegions = computed(() => {
  if (Array.isArray(props.template)) return {}
  const others: Record<string, SectionConfig[]> = {}
  const knownKeys = ['header', 'left', 'right']
  
  for (const key in props.template) {
    if (!knownKeys.includes(key)) {
      const value = props.template[key]
      if (Array.isArray(value)) {
        others[key] = value
      }
    }
  }
  return others
})

const getComponent = (name: string) => componentMap[name] || CvSection
const getContent = (id: string): unknown => props.contentMap[id] || ''
</script>
