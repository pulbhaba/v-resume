<template>
  <CvLayout>
    <CvHeader :data="headerData" />
    <CvContact :data="contactData" />
    
    <component 
      v-for="section in sections" 
      :key="section.id"
      :is="getComponent(section.component)"
      :title="section.title"
      :content="getContent(section.id)"
    />
  </CvLayout>
</template>

<script setup>
import { computed } from 'vue'
import CvLayout from './layouts/CvLayout.vue'
import CvHeader from './components/CvHeader.vue'
import CvContact from './components/CvContact.vue'
import CvSection from './components/CvSection.vue'
import Experience from './components/Experience.vue'
import Education from './components/Education.vue'
import Skills from './components/Skills.vue'
import Achievements from './components/Achievements.vue'
import References from './components/References.vue'

// Import content
import headerData from './content/header.yml'
import contactData from './content/contact.yml'
import sections from './content/sections.yml'
import summaryMd from './content/summary.md'
import experienceMd from './content/experience.md'
import educationMd from './content/education.md'
import skillsYaml from './content/skills.yml'
import achievementsMd from './content/achievements.md'
import referencesMd from './content/references.md'

const contentMap = {
  summary: summaryMd,
  experience: experienceMd,
  education: educationMd,
  skills: skillsYaml,
  achievements: achievementsMd,
  references: referencesMd
}

const componentMap = {
  CvSection,
  Experience,
  Education,
  Skills,
  Achievements,
  References
}

const getComponent = (name) => componentMap[name] || CvSection
const getContent = (id) => contentMap[id] || ''
</script>
