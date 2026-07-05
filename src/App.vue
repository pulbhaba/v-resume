<template>
  <CvLayout>
    <CvHeader :data="headerData" />
    <div v-if="currentLayoutName === 'classic' && Array.isArray(currentLayout)">
      <div class="mb-4 no-print flex justify-end">
        <button 
          @click="toggleLayout" 
          class="text-xs bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded transition-colors"
        >
          Switch to Professional Layout
        </button>
      </div>
      <CvContact :data="contactData" />
      <component 
        v-for="section in currentLayout" 
        :key="section.id"
        :is="getComponent(section.component)"
        :title="section.title"
        :content="getContent(section.id)"
        :data="getContent(section.id)"
      />
    </div>

    <div v-else-if="currentLayoutName === 'professional' && isTemplateStructure(currentLayout)" class="text-sm">
      <div class="mb-4 no-print flex justify-end">
        <button 
          @click="toggleLayout" 
          class="text-xs bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded transition-colors"
        >
          Switch to Classic Layout
        </button>
      </div>
      <div v-if="currentLayout.header" class="mb-4">
        <component 
          v-for="section in currentLayout.header" 
          :key="section.id"
          :is="getComponent(section.component)"
          :title="section.title"
          :content="getContent(section.id)"
          :data="getContent(section.id)"
        />
      </div>
      
      <div class="grid grid-cols-12 gap-8">
        <div class="col-span-4">
          <component 
            v-for="section in currentLayout.left" 
            :key="section.id"
            :is="getComponent(section.component)"
            :title="section.title"
            :content="getContent(section.id)"
            :data="getContent(section.id)"
            :isColumn="true"
          />
        </div>
        <div class="col-span-8 border-l border-gray-200 pl-8">
          <component 
            v-for="section in currentLayout.right" 
            :key="section.id"
            :is="getComponent(section.component)"
            :title="section.title"
            :content="getContent(section.id)"
            :data="getContent(section.id)"
          />
        </div>
      </div>
    </div>
  </CvLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import CvLayout from './layouts/CvLayout.vue'
import CvHeader from './components/CvHeader.vue'
import CvSection from './components/CvSection.vue'
import Experience from './components/Experience.vue'
import Education from './components/Education.vue'
import Skills from './components/Skills.vue'
import Achievements from './components/Achievements.vue'
import References from './components/References.vue'
import CvContact from './components/CvContact.vue'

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

const contentMap: Record<string, string | Record<string, unknown>> = {
  summary: summaryYaml,
  experience: experienceYaml,
  education: educationYaml,
  skills: skillsYaml,
  achievements: achievementsYaml,
  references: referencesYaml,
  contact: contactData
}

import type { Component } from 'vue'

const componentMap: Record<string, Component> = {
  CvSection,
  Experience,
  Education,
  Skills,
  Achievements,
  References,
  CvContact
}

interface SectionConfig {
  id: string;
  title: string;
  component: string;
}

interface TemplateStructure {
  header?: SectionConfig[];
  left?: SectionConfig[];
  right?: SectionConfig[];
}

interface LayoutConfig {
  layout: string;
  templates: Record<string, SectionConfig[] | TemplateStructure>;
}

const currentLayoutName = ref<string>((sectionsConfig as unknown as LayoutConfig).layout || 'classic')
const currentLayout = computed(() => (sectionsConfig as unknown as LayoutConfig).templates[currentLayoutName.value])

const isTemplateStructure = (layout: SectionConfig[] | TemplateStructure): layout is TemplateStructure => {
  return !Array.isArray(layout)
}

const toggleLayout = () => {
  currentLayoutName.value = currentLayoutName.value === 'classic' ? 'professional' : 'classic'
}

const getComponent = (name: string) => componentMap[name] || CvSection
const getContent = (id: string): string | Record<string, unknown> => contentMap[id] || ''
</script>
