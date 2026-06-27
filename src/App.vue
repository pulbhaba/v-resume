<template>
  <CvLayout>
    <CvHeader :data="headerData" />
    <div v-if="currentLayoutName === 'classic'">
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
      />
    </div>

    <div v-else-if="currentLayoutName === 'professional'" class="text-sm">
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
import headerData from './content/header.yml'
import contactData from './content/contact.yml'
import sectionsConfig from './content/sections.yml'
import summaryMd from './content/summary.md'
import experienceMd from './content/experience.md'
import educationMd from './content/education.md'
import skillsYaml from './content/skills.yml'
import achievementsMd from './content/achievements.md'
import referencesMd from './content/references.md'

const contentMap: Record<string, any> = {
  summary: summaryMd,
  experience: experienceMd,
  education: educationMd,
  skills: skillsYaml,
  achievements: achievementsMd,
  references: referencesMd,
  contact: contactData
}

const componentMap: Record<string, any> = {
  CvSection,
  Experience,
  Education,
  Skills,
  Achievements,
  References,
  CvContact
}

const currentLayoutName = ref(sectionsConfig.layout || 'classic')
const currentLayout = computed(() => sectionsConfig.templates[currentLayoutName.value])

const toggleLayout = () => {
  currentLayoutName.value = currentLayoutName.value === 'classic' ? 'professional' : 'classic'
}

const getComponent = (name: string) => componentMap[name] || CvSection
const getContent = (id: string) => contentMap[id] || ''
</script>
