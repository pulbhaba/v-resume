<template>
  <div v-if="Array.isArray(template)">
    <component 
      v-for="section in template" 
      :key="section.id"
      :is="getComponent(section.component)"
      :title="section.title"
      :fontSize="section.fontSize"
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
        :data="getContent(section.id)"
        v-bind="section.props"
      />
    </div>
    
    <div v-if="template.left || template.right" class="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
      <div v-if="template.left" class="col-span-1 md:col-span-4">
        <component 
          v-for="section in template.left" 
          :key="section.id"
          :is="getComponent(section.component)"
          :title="section.title"
          :fontSize="section.fontSize"
          :data="getContent(section.id)"
          v-bind="section.props"
        />
      </div>
      <div v-if="template.right" :class="template.left ? 'col-span-1 md:col-span-8 md:border-l md:border-gray-200 md:pl-8' : 'col-span-1 md:col-span-12'">
        <component 
          v-for="section in template.right" 
          :key="section.id"
          :is="getComponent(section.component)"
          :title="section.title"
          :fontSize="section.fontSize"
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
        :data="getContent(section.id)"
        v-bind="section.props"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import CvSection from './CvSection.vue'
import CvExperience from './CvExperience.vue'
import CvEducation from './CvEducation.vue'
import CvSkills from './CvSkills.vue'
import CvAchievements from './CvAchievements.vue'
import CvReferences from './CvReferences.vue'
import CvContact from './CvContact.vue'
import CvHeader from './CvHeader.vue'
import CvAtsHeader from './CvAtsHeader.vue'
import type { SectionConfig, TemplateStructure } from '@/types'

import type { Component } from 'vue'

const props = defineProps<{
  template: SectionConfig[] | TemplateStructure;
  contentMap: Record<string, unknown>;
}>()

const componentMap: Record<string, Component> = {
  CvSection,
  CvExperience,
  CvEducation,
  CvSkills,
  CvAchievements,
  CvReferences,
  CvContact,
  CvHeader,
  CvAtsHeader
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
